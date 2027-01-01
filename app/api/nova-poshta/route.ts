import { NextResponse } from 'next/server';

// Проксі до API Нової Пошти: ключ залишається на сервері і не потрапляє в браузер.
const API_URL = 'https://api.novaposhta.ua/v2.0/json/';

interface NpResponse<T> {
  success: boolean;
  data: T[];
  errors?: string[];
}

interface Settlements {
  Addresses: {
    Present: string;
    DeliveryCity: string;
    Warehouses: number | string;
  }[];
}

interface Warehouse {
  Ref: string;
  Description: string;
}

async function callNovaPoshta<T>(
  calledMethod: string,
  methodProperties: Record<string, string>
): Promise<T[]> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      apiKey: process.env.NOVA_POSHTA_API_KEY ?? '',
      modelName: 'AddressGeneral',
      calledMethod,
      methodProperties,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const json = (await res.json()) as NpResponse<T>;
  if (!json.success) throw new Error(json.errors?.join('; ') || 'API error');
  return json.data;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const q = (searchParams.get('q') ?? '').trim().slice(0, 100);
  const cityRef = searchParams.get('cityRef') ?? '';

  try {
    if (type === 'cities') {
      if (q.length < 2) return NextResponse.json({ options: [] });

      const data = await callNovaPoshta<Settlements>('searchSettlements', {
        CityName: q,
        Limit: '20',
        Page: '1',
      });
      const options = (data[0]?.Addresses ?? [])
        .filter((a) => a.DeliveryCity && Number(a.Warehouses) > 0)
        .map((a) => ({ value: a.DeliveryCity, label: a.Present }));
      return NextResponse.json({ options });
    }

    if (type === 'warehouses' && cityRef) {
      const data = await callNovaPoshta<Warehouse>('getWarehouses', {
        CityRef: cityRef,
        FindByString: q,
        Limit: '50',
        Page: '1',
      });
      const options = data.map((w) => ({ value: w.Ref, label: w.Description }));
      return NextResponse.json({ options });
    }

    return NextResponse.json({ error: 'Некоректний запит.' }, { status: 400 });
  } catch (e) {
    console.error('Nova Poshta:', e);
    return NextResponse.json(
      { error: 'Довідник Нової Пошти тимчасово недоступний.' },
      { status: 502 }
    );
  }
}
