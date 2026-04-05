// app/page.tsx
export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:space-y-16 sm:px-6 sm:py-10">
      <section className="grid items-center gap-8 md:grid-cols-[1.4fr,1fr] md:gap-10">
        <div className="min-w-0">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-blue-600">
            Техническая эксплуатация
          </p>
          <h1 className="mb-4 text-balance text-2xl font-semibold sm:text-3xl md:text-4xl">
            Более 130 объектов недвижимости в управлении
          </h1>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Мы увеличиваем жизненный цикл объектов коммерческой недвижимости за счёт
            эффективной системы технической эксплуатации и обслуживания всех инженерных систем.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700 active:bg-blue-800 sm:w-auto"
            >
              Заказать обратный звонок
            </button>
            <button
              type="button"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-medium text-slate-900 hover:bg-slate-50 active:bg-slate-100 sm:w-auto"
            >
              Отправить заявку
            </button>
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 p-5 text-white shadow-lg sm:p-6">
          <h2 className="text-lg font-semibold mb-3">Техническое управление</h2>
          <p className="text-sm text-blue-50 mb-4">
            Индивидуальная система эксплуатации для каждого объекта: от складских помещений
            до высотных бизнес-центров.
          </p>
          <ul className="space-y-2 text-sm text-blue-50/90">
            <li>• Круглосуточные аварийные и сервисные бригады 24/7/365</li>
            <li>• Планирование ТО, реконструкции и модернизации</li>
            <li>• Технический аудит и энергоаудит</li>
          </ul>
        </div>
      </section>

      <section className="space-y-5 sm:space-y-6">
        <h2 className="text-xl font-semibold sm:text-2xl">Наши услуги</h2>
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            'Эксплуатация и ремонт инженерных систем',
            'Мобильные сервисные и аварийные бригады',
            'Консультирование и технический аудит',
            'Проектирование инженерных систем',
            'Проведение энергоаудитов',
            'Технический надзор и обследование',
          ].map((title) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
            >
              <h3 className="text-sm font-semibold mb-2">{title}</h3>
              <p className="text-xs text-slate-600">
                Подробное описание услуги, её состав и преимущества для собственника объекта.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="min-w-0">
          <h2 className="mb-4 text-xl font-semibold sm:text-2xl">6 причин обратиться к нам</h2>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            <li>• Более 10 лет опыта комплексного управления недвижимостью</li>
            <li>• Все необходимые сертификаты и лицензии</li>
            <li>• Собственная производственная база и штат специалистов</li>
            <li>• Страхование профессиональной ответственности</li>
            <li>• Собственная служба клиентского сервиса</li>
            <li>• Прозрачная система отчётности</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
          <h3 className="text-lg font-semibold mb-3">Нам доверяют</h3>
          <p className="text-sm text-slate-200 mb-4">
            Среди наших клиентов – крупные промышленно-производственные предприятия,
            бизнес-центры и медицинские центры федерального уровня.
          </p>
          <p className="text-xs text-slate-400">
            Здесь можно вывести логотипы или цитаты отзывов клиентов.
          </p>
        </div>
      </section>
    </div>
  );
}
