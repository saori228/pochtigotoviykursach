import MainLayout from "@/Layouts/MainLayout"
import { Head, Link } from "@inertiajs/react"

export default function Conditions({ auth }) {
  return (
    <MainLayout auth={auth}>
      <Head title="Условия" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Варианты использования</h1>
        <p className="text-gray-400 text-lg mb-16 max-w-3xl">
          В MFO мы удовлетворяем разнообразные потребности как частных лиц, так и предприятий, предлагая широкий спектр
          финансовых решений
        </p>

        {/* For Individuals */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Для физических лиц</h2>
              <p className="text-gray-400 mb-8">
                Для физических лиц наши услуги открывают путь к грамотному инвестированию, а гибкие условия кредитования
                физических лиц обеспечивают жизненно важную поддержку на различных этапах жизни. Мы также уделяем
                приоритетное внимание планированию выхода на пенсию, обеспечивая нашим клиентам финансовое благополучие
                в будущем.
              </p>
              <div className="flex items-center gap-8">
                <div>
                  <p className="text-4xl font-bold text-[#c4ff0d]">78%</p>
                  <p className="text-sm text-gray-400">Надежное планирование</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#c4ff0d]">63%</p>
                  <p className="text-sm text-gray-400">Управление долгом</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#c4ff0d]">91%</p>
                  <p className="text-sm text-gray-400">Снижение финансовой нагрузки</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="card">
                <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Управление личными финансами</h3>
              </div>
              <div className="card">
                <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Сбережения на будущее</h3>
              </div>
              <div className="card">
                <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Инвестиции</h3>
              </div>
              <div className="card">
                <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Финансирование образования</h3>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/application" className="btn-primary inline-block">
              Оформить
            </Link>
            <Link href="/credits" className="text-neutral-400 hover:text-white transition-colors inline-block">
              Подробнее
            </Link>
          </div>
        </div>

        {/* For Business */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Для бизнеса</h2>
          <p className="text-gray-400 mb-12 max-w-3xl">
            Для бизнеса мы предлагаем решения для пополнения оборотного капитала, которые оптимизируют денежные потоки,
            а наши индивидуальные варианты финансирования способствуют расширению бизнеса. Каким бы ни были ваши
            финансовые устремления, MFO стремится предоставить необходимые инструменты и поддержку для их достижения
          </p>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="card text-center">
              <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Стартапы и предпринимателей</h3>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Управление денежными потоками</h3>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Расширение бизнеса</h3>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Платежные решения</h3>
            </div>
          </div>

          <div className="flex items-center gap-8 mb-8">
            <div>
              <p className="text-4xl font-bold text-[#c4ff0d]">65%</p>
              <p className="text-sm text-gray-400">управление денежными потоками</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#c4ff0d]">70%</p>
              <p className="text-sm text-gray-400">стимулирование расширения бизнеса</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#c4ff0d]">45%</p>
              <p className="text-sm text-gray-400">Упростить обработку заработной платы</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Link href="/application" className="btn-primary inline-block">
              Оформить
            </Link>
            <Link href="/credits" className="text-neutral-400 hover:text-white transition-colors inline-block">
              Подробнее
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
