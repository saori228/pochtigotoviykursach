"use client"

import MainLayout from "@/Layouts/MainLayout"
import { Head } from "@inertiajs/react"
import { useState } from "react"

export default function About({ auth }) {
  const [activeSection, setActiveSection] = useState("online")

  return (
    <MainLayout auth={auth}>
      <Head title="О нас" />

      <div className="min-h-screen flex flex-col">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-1">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Наши особенности</h1>
          <p className="text-gray-400 text-lg mb-16 max-w-3xl">
            Воспользуйтесь множеством мощных функций в вашем банке, включая бесперебойный онлайн-банкинг, безопасные
            транзакции и персонализированную финансовую информацию, - все это предназначено для улучшения вашего
            банковского обслуживания.
          </p>

          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <button
              onClick={() => setActiveSection("online")}
              className={`p-6 rounded-2xl text-left transition-all ${
                activeSection === "online"
                  ? "bg-gray-800 border-2 border-[#c4ff0d]"
                  : "bg-gray-900 border-2 border-gray-800"
              }`}
            >
              <h3 className="font-semibold mb-2">Онлайн банк</h3>
            </button>
            <button
              onClick={() => setActiveSection("tools")}
              className={`p-6 rounded-2xl text-left transition-all ${
                activeSection === "tools"
                  ? "bg-gray-800 border-2 border-[#c4ff0d]"
                  : "bg-gray-900 border-2 border-gray-800"
              }`}
            >
              <h3 className="font-semibold mb-2">Финансовые инструменты</h3>
            </button>
            <button
              onClick={() => setActiveSection("support")}
              className={`p-6 rounded-2xl text-left transition-all ${
                activeSection === "support"
                  ? "bg-gray-800 border-2 border-[#c4ff0d]"
                  : "bg-gray-900 border-2 border-gray-800"
              }`}
            >
              <h3 className="font-semibold mb-2">Служба поддержки клиентов</h3>
            </button>
            <button
              onClick={() => setActiveSection("security")}
              className={`p-6 rounded-2xl text-left transition-all ${
                activeSection === "security"
                  ? "bg-gray-800 border-2 border-[#c4ff0d]"
                  : "bg-gray-900 border-2 border-gray-800"
              }`}
            >
              <h3 className="font-semibold mb-2">Безопасность</h3>
            </button>
          </div>

          {/* Content Sections */}
          <div className="grid md:grid-cols-2 gap-12">
            {activeSection === "online" && (
              <>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Круглосуточный доступ к учетной записи</h3>
                  <p className="text-gray-400">
                    Наслаждайтесь удобством доступа к своим счетам в любое время и в любом месте через нашу безопасную
                    платформу онлайн-банкинга. С легкостью проверяйте баланс, переводите средства и оплачивайте счета.
                  </p>
                </div>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Мобильное банковское приложение</h3>
                  <p className="text-gray-400">
                    Следите за своими финансами на ходу с помощью нашего удобного приложения для мобильного банкинга.
                    Легко управляйте своими счетами, вносите депозиты и осуществляйте платежи со своего смартфона или
                    планшета.
                  </p>
                </div>
              </>
            )}

            {activeSection === "tools" && (
              <>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Инструменты финансового планирования</h3>
                  <p className="text-gray-400">
                    Получите доступ к комплексным инструментам финансового планирования, которые помогут вам ставить
                    цели, отслеживать расходы и планировать свое финансовое будущее с уверенностью.
                  </p>
                </div>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Аналитика и отчеты</h3>
                  <p className="text-gray-400">
                    Получайте подробную аналитику и отчеты о ваших финансовых операциях для принятия обоснованных
                    решений.
                  </p>
                </div>
              </>
            )}

            {activeSection === "support" && (
              <>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">24/7 Поддержка клиентов</h3>
                  <p className="text-gray-400">
                    Наша команда поддержки всегда готова помочь вам с любыми вопросами или проблемами. Свяжитесь с нами
                    через чат, email или телефон в любое время.
                  </p>
                </div>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">База знаний</h3>
                  <p className="text-gray-400">
                    Получите доступ к обширной базе знаний с ответами на часто задаваемые вопросы и руководствами по
                    использованию наших услуг.
                  </p>
                </div>
              </>
            )}

            {activeSection === "security" && (
              <>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Безопасные транзакции</h3>
                  <p className="text-gray-400">
                    Будьте уверены, что ваши транзакции защищены лучшими в отрасли мерами безопасности. Мы используем
                    шифрование и многофакторную аутентификацию для защиты вашей финансовой информации.
                  </p>
                </div>
                <div className="card">
                  <div className="w-16 h-16 bg-[#c4ff0d] rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Защита данных</h3>
                  <p className="text-gray-400">
                    Ваши личные данные защищены современными технологиями шифрования и строгими протоколами
                    безопасности.
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
