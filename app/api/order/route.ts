import { NextResponse } from 'next/server';
import { normalizePhone, PHONE_ERROR } from '@/lib/phone';

interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

interface OrderPayload {
  name: string;
  phone: string;
  city?: string;
  comment?: string;
  items: OrderItem[];
  total: number;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as OrderPayload;

    if (!body.name?.trim() || !body.phone?.trim() || !body.items?.length) {
      return NextResponse.json(
        { error: 'Не заповнені обов’язкові поля або порожній кошик.' },
        { status: 400 }
      );
    }

    const phone = normalizePhone(body.phone);
    if (!phone) {
      return NextResponse.json({ error: PHONE_ERROR }, { status: 400 });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const itemsList = body.items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} — ${item.qty} шт. × ${item.price} ₴`
      )
      .join('\n');

    const message = [
      '🛒 Нове замовлення — ItemCommunion',
      '',
      `👤 Ім’я / громада: ${body.name.trim()}`,
      `📞 Телефон: ${phone}`,
      `📍 Доставка: ${body.city?.trim() || 'не вказано'}`,
      body.comment?.trim() ? `💬 Коментар: ${body.comment.trim()}` : '',
      '',
      'Товари:',
      itemsList,
      '',
      `💰 Разом: ${body.total} ₴`,
    ]
      .filter(Boolean)
      .join('\n');

    // Якщо токени ще не додані в .env.local — просто пишемо замовлення в консоль сервера
    if (!token || !chatId) {
      console.log('\n--- ТЕСТОВЕ ЗАМОВЛЕННЯ (Telegram не підключено) ---');
      console.log(message);
      console.log('---------------------------------------------------\n');
      return NextResponse.json({ ok: true, mode: 'console' });
    }

    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      }
    );

    if (!tgRes.ok) {
      return NextResponse.json(
        { error: 'Не вдалося надіслати сповіщення.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Помилка обробки запиту.' },
      { status: 500 }
    );
  }
}