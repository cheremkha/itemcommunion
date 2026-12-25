export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="font-serif text-3xl font-semibold text-graphite">
        Доставка та оплата
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
        <p>
          <strong className="text-graphite">Доставка:</strong> відправляємо
          замовлення по всій Україні службою «Нова Пошта» (у відділення або
          поштомат).
        </p>
        <p>
          <strong className="text-graphite">Оплата:</strong> оплата при
          отриманні (накладений платіж) або безготівковий переказ на картку /
          рахунок громади за домовленістю.
        </p>
      </div>
    </div>
  );
}