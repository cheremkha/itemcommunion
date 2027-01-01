'use client';

import { useState } from 'react';
import SearchSelect from '@/components/SearchSelect';

export interface Delivery {
  city: string;
  cityRef: string;
  warehouse: string;
}

export const EMPTY_DELIVERY: Delivery = { city: '', cityRef: '', warehouse: '' };

interface NovaPoshtaFieldsProps {
  value: Delivery;
  onChange: (value: Delivery) => void;
}

export default function NovaPoshtaFields({
  value,
  onChange,
}: NovaPoshtaFieldsProps) {
  // Поки відділення не обране зі списку, введений текст служить пошуком
  const [query, setQuery] = useState('');
  const city = value.city.trim();

  const cityUrl =
    city.length >= 2 && !value.cityRef
      ? `/api/nova-poshta?type=cities&q=${encodeURIComponent(city)}`
      : null;

  const warehouseUrl = value.cityRef
    ? `/api/nova-poshta?type=warehouses&cityRef=${encodeURIComponent(
        value.cityRef
      )}&q=${encodeURIComponent(query.trim())}`
    : null;

  return (
    <>
      <SearchSelect
        label="Населений пункт"
        placeholder="Почніть вводити, наприклад: Рівне"
        text={value.city}
        url={cityUrl}
        onType={(text) => {
          setQuery('');
          onChange({ city: text, cityRef: '', warehouse: '' });
        }}
        onSelect={(o) => {
          setQuery('');
          onChange({ city: o.label, cityRef: o.value, warehouse: '' });
        }}
      />
      <SearchSelect
        label="Відділення або поштомат"
        placeholder="Номер чи вулиця"
        text={value.warehouse}
        url={warehouseUrl}
        disabled={!city}
        onType={(text) => {
          setQuery(text);
          onChange({ ...value, warehouse: text });
        }}
        onSelect={(o) => {
          setQuery('');
          onChange({ ...value, warehouse: o.label });
        }}
      />
    </>
  );
}
