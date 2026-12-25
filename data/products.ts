export type ProductCategory = 'roznosy' | 'stakanchyky' | 'nabory' | 'dozatory';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  categoryLabel: string;
  shortDescription: string;
  image: string;
  inStock: boolean;
  isPopular?: boolean;
}

export const CATEGORIES: { slug: ProductCategory; label: string }[] = [
  { slug: 'nabory', label: 'Набори та комплекти' },
  { slug: 'roznosy', label: 'Розноcи та тарілки' },
  { slug: 'stakanchyky', label: 'Стаканчики' },
  { slug: 'dozatory', label: 'Дозатори' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'komplekt-roznos-40-kryshka-stakanchyky-1000-dozator',
    name: 'КОМПЛЕКТ: Рознос на 40 стаканчиків + Кришка + Стаканчики 1000 шт + Дозатор',
    price: 5000,
    category: 'nabory',
    categoryLabel: 'Набори та комплекти',
    shortDescription: 'Повний готовий комплект для проведення причастя в церковній громаді.',
    image: '/images/komplekt-40.webp',
    inStock: true,
    isPopular: true,
  },
  {
    id: '2',
    slug: 'roznos-na-72-stakanchyky-z-kryshkoyu',
    name: 'Тарілка для стаканчиків (Рознос) на 72 стаканчики з кришкою',
    price: 4200,
    category: 'roznosy',
    categoryLabel: 'Розноcи та тарілки',
    shortDescription: 'Місткий рознос на 72 стаканчики у комплекті з захисною кришкою.',
    image: '/images/roznos-72.webp',
    inStock: true,
    isPopular: true,
  },
  {
    id: '3',
    slug: 'nabir-dlya-prychastya-na-6-person',
    name: 'Набір для проведення причастя на 6 персон',
    price: 2950,
    category: 'nabory',
    categoryLabel: 'Набори та комплекти',
    shortDescription: 'Компактний набір для домашніх груп, відвідувань та невеликих зібрань.',
    image: '/images/nabir-6.webp',
    inStock: true,
    isPopular: true,
  },
  {
    id: '4',
    slug: 'roznos-na-40-stakanchykiv',
    name: 'Тарілка для стаканчиків (Рознос) на 40 стаканчиків',
    price: 2500,
    category: 'roznosy',
    categoryLabel: 'Розноcи та тарілки',
    shortDescription: 'Зручний класичний рознос для 40 стаканчиків причастя.',
    image: '/images/roznos-40.webp',
    inStock: true,
  },
  {
    id: '5',
    slug: 'komplekt-tarilka-dlya-khlibu-kryshka',
    name: 'Комплект: Тарілка для хлібу + кришка',
    price: 2000,
    category: 'nabory',
    categoryLabel: 'Набори та комплекти',
    shortDescription: 'Тарілка для хлібу у комплекті з кришкою для охайного подання.',
    image: '/images/tarilka-khlib.webp',
    inStock: true,
  },
  {
    id: '6',
    slug: 'stakanchyky-1000-sht',
    name: 'Стаканчики 1000 шт.',
    price: 2000,
    category: 'stakanchyky',
    categoryLabel: 'Стаканчики',
    shortDescription: 'Вигідна упаковка одноразових стаканчиків для регулярних зібрань.',
    image: '/images/stakanchyky-1000.webp',
    inStock: true,
  },
  {
    id: '7',
    slug: 'kryshka-roznosu-dlya-vyna',
    name: 'Кришка розносу для вина',
    price: 1500,
    category: 'roznosy',
    categoryLabel: 'Розноcи та тарілки',
    shortDescription: 'Захисна кришка для розносу стаканчиків для вина.',
    image: '/images/kryshka-vyno.webp',
    inStock: true,
  },
  {
    id: '8',
    slug: 'dozator-vyna-500-ml',
    name: 'Дозатор вина 500 мл',
    price: 200,
    category: 'dozatory',
    categoryLabel: 'Дозатори',
    shortDescription: 'Зручний дозатор на 500 мл для акуратного розливу у стаканчики.',
    image: '/images/dozator-500.webp',
    inStock: true,
  },
  {
    id: '9',
    slug: 'stakanchyky-50-sht',
    name: 'Стаканчики 50 шт',
    price: 100,
    category: 'stakanchyky',
    categoryLabel: 'Стаканчики',
    shortDescription: 'Компактна упаковка на 50 стаканчиків для причастя.',
    image: '/images/stakanchyky-50.webp',
    inStock: true,
  },
];

export const PHONE_DISPLAY = '+38 (066) 283-64-60';
export const PHONE_HREF = 'tel:+380662836460';

export function formatPrice(price: number): string {
  return `${price.toLocaleString('uk-UA')} ₴`;
}