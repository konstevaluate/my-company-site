export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-6">
      <h1 className="text-2xl font-semibold sm:text-3xl">Контакты</h1>
      <p className="text-slate-700 text-base leading-relaxed">
        Свяжитесь с нами по телефону или электронной почте — мы ответим на вопросы по
        технической эксплуатации и управлению объектами.
      </p>
      <ul className="space-y-4 text-base">
        <li>
          <span className="block text-sm text-slate-500">Телефон</span>
          <a
            href="tel:+74959884777"
            className="inline-flex min-h-11 items-center font-semibold text-blue-600"
          >
            +7 (495) 988-47-77
          </a>
        </li>
        <li>
          <span className="block text-sm text-slate-500">Адрес</span>
          <span className="text-slate-800">
            123112, Москва, ул. Тестовская, д. 10, БЦ «Северная Башня»
          </span>
        </li>
      </ul>
    </div>
  );
}
