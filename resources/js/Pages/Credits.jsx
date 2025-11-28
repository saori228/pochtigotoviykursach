"use client"

import MainLayout from "@/Layouts/MainLayout"
import { Head, Link } from "@inertiajs/react"
import { useState } from "react"

export default function Credits({ auth }) {
  const [activeTab, setActiveTab] = useState("individual")

  return (
    <MainLayout auth={auth}>
      <Head title="Кредиты" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Наши продукты</h1>
        <p className="text-gray-400 text-lg mb-12 max-w-3xl">
          Откройте для себя широкий спектр комплексных и настраиваемых финансовых продуктов в MFO, разработанных в
          соответствии с вашими уникальными потребностями и стремлениями
        </p>

        {/* Tab Buttons */}
        <div className="flex gap-4 mb-12">
          <button
            onClick={() => setActiveTab("individual")}
            className={`px-8 py-3 rounded-full font-medium transition-colors ${
              activeTab === "individual" ? "bg-[#c4ff0d] text-black" : "bg-gray-800 text-white hover:bg-gray-700"
            }`}
          >
            Для физических лиц
          </button>
          <button
            onClick={() => setActiveTab("business")}
            className={`px-8 py-3 rounded-full font-medium transition-colors ${
              activeTab === "business" ? "bg-[#c4ff0d] text-black" : "bg-gray-800 text-white hover:bg-gray-700"
            }`}
          >
            Для бизнеса
          </button>
        </div>

        {/* Individual Content */}
        {activeTab === "individual" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Card 1 */}
              <div className="card">
                <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm-1 16.5l-4-4 1.41-1.41L11 15.68l5.59-5.59L18 11.5l-7 7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Управление личными финансами</h3>
                <p className="text-gray-400 mb-6">
                  Для физических лиц наши услуги открывают путь к грамотному инвестированию, а гибкие условия
                  кредитования физических лиц обеспечивают жизненно важную поддержку на различных этапах жизни. Мы также
                  уделяем приоритетное внимание планированию выхода на пенсию, обеспечивая нашим клиентам финансовое
                  благополучие в будущем
                </p>
                <div className="flex items-center gap-8 mb-6">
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
                <div className="flex gap-4">
                  <Link href="/application" className="btn-primary inline-block">
                    Оформить
                  </Link>
                  <Link href="/conditions" className="text-neutral-400 hover:text-white transition-colors inline-block">
                    Подробнее
                  </Link>
                </div>
              </div>

              {/* Card 2 */}
              <div className="card">
                <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Сбережения на будущее</h3>
                <p className="text-gray-400 mb-6">
                  Каким бы ни были ваши финансовые устремления, MFO стремится предоставить необходимые инструменты и
                  поддержку для их достижения
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#c4ff0d]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Управление личными финансами</p>
                      <p className="text-sm text-gray-400">Инвестиции</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#c4ff0d]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Финансирование образования</p>
                      <p className="text-sm text-gray-400">Образование</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Link href="/application" className="btn-primary inline-block">
                    Оформить
                  </Link>
                  <Link href="/conditions" className="text-neutral-400 hover:text-white transition-colors inline-block">
                    Подробнее
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Business Content */}
        {activeTab === "business" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Card 1 */}
              <div className="card">
                <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Стартапы и предприниматели</h3>
                <p className="text-gray-400 mb-6">
                  Для бизнеса мы предлагаем решения для пополнения оборотного капитала, которые оптимизируют денежные
                  потоки, а наши индивидуальные варианты финансирования способствуют расширению бизнеса. Каким бы ни
                  были ваши финансовые устремления, MFO стремится предоставить необходимые инструменты и поддержку для
                  их достижения
                </p>
                <div className="flex items-center gap-8 mb-6">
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
                  <Link href="/conditions" className="text-neutral-400 hover:text-white transition-colors inline-block">
                    Подробнее
                  </Link>
                </div>
              </div>

              {/* Card 2 */}
              <div className="card">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-800 p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                      </svg>
                    </div>
                    <h4 className="font-semibold mb-2">Стартапы и предпринимателей</h4>
                    <p className="text-sm text-gray-400">Финансирование для роста</p>
                  </div>
                  <div className="bg-gray-800 p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    </div>
                    <h4 className="font-semibold mb-2">Управление денежными потоками</h4>
                    <p className="text-sm text-gray-400">Оптимизация финансов</p>
                  </div>
                  <div className="bg-gray-800 p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                      </svg>
                    </div>
                    <h4 className="font-semibold mb-2">Расширение бизнеса</h4>
                    <p className="text-sm text-gray-400">Масштабирование</p>
                  </div>
                  <div className="bg-gray-800 p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-[#c4ff0d] rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" />
                      </svg>
                    </div>
                    <h4 className="font-semibold mb-2">Платежные решения</h4>
                    <p className="text-sm text-gray-400">Удобные платежи</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Link href="/application" className="btn-primary inline-block flex-1 text-center">
                    Оформить
                  </Link>
                  <Link href="/conditions" className="text-neutral-400 hover:text-white transition-colors inline-block flex-1 text-center">
                    Подробнее
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </MainLayout>
  )
}
