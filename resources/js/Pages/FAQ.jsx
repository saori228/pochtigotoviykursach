"use client"

import MainLayout from "@/Layouts/MainLayout"
import { Head } from "@inertiajs/react"
import { useState } from "react"

export default function FAQ({ auth }) {
  const [openFaq, setOpenFaq] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const faqs = [
    {
      question: "Как мне открыть счет в вашем банке?",
      answer:
        "Открыть счет в вашем банке очень просто. Просто посетите наш веб-сайт и нажмите на кнопку 'Подать заявку'. Следуйте инструкциям, предоставьте необходимую информацию и завершите процесс подачи заявки. Если у вас есть какие-либо вопросы или вам нужна помощь, наша служба поддержки клиентов всегда готова помочь.",
    },
    {
      question: "Какие документы мне нужно предоставить, чтобы подать заявку на получение кредита?",
      answer:
        "Документы, необходимые для подачи заявки на получение кредита, могут варьироваться в зависимости от типа кредита, на который вы претендуете. Как правило, вам потребуется предоставить документы, удостоверяющие личность (например, паспорт или водительские права), подтверждение дохода (например, платежные квитанции или налоговые декларации) и информацию о залоге (если применимо). Наши кредитные специалисты ознакомят вас с конкретными требованиями в процессе подачи заявки.",
    },
    {
      question: "Как я могу получить доступ к своим учетным записям онлайн?",
      answer:
        "Получить доступ к своим учетным записям онлайн очень просто. Просто войдите в систему, используя свои учетные данные, и вы сможете просматривать балансы счетов, историю транзакций и управлять своими финансами 24/7 из любого места.",
    },
    {
      question: "Безопасны ли мои транзакции и личная информация?",
      answer:
        "Да, безопасность ваших транзакций и личной информации является нашим главным приоритетом. Мы используем передовые технологии шифрования, многофакторную аутентификацию и строгие протоколы безопасности для защиты ваших данных.",
    },
    {
      question: "Какие процентные ставки вы предлагаете по кредитам?",
      answer:
        "Процентные ставки по кредитам зависят от типа кредита, суммы, срока и вашей кредитной истории. Мы предлагаем конкурентные ставки от 9.9% до 15% годовых. Для получения точной информации, пожалуйста, свяжитесь с нашими специалистами.",
    },
    {
      question: "Как долго рассматривается заявка на кредит?",
      answer:
        "Обычно рассмотрение заявки занимает от 1 до 3 рабочих дней. В некоторых случаях решение может быть принято в течение нескольких часов. Мы стараемся обрабатывать заявки максимально быстро.",
    },
    {
      question: "Могу ли я досрочно погасить кредит?",
      answer:
        "Да, вы можете досрочно погасить кредит в любое время без штрафных санкций. Это поможет вам сэкономить на процентах и быстрее закрыть кредитное обязательство.",
    },
    {
      question: "Какие способы пополнения кредитной карты доступны?",
      answer:
        "Вы можете пополнить кредитную карту через онлайн-банкинг, мобильное приложение, банкоматы партнерских банков или в наших офисах. Все способы пополнения доступны 24/7.",
    },
  ]

  const displayedFaqs = showAll ? faqs : faqs.slice(0, 4)

  return (
    <MainLayout auth={auth}>
      <Head title="FAQ" />

      <div className="min-h-screen flex flex-col">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-1">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Часто задаваемые вопросы</h1>
          <p className="text-gray-400 text-lg mb-12">
            У вас все еще есть какие-либо вопросы? Свяжитесь с нашей командой через{" "}
            <a href="mailto:support@yourbank.com" className="text-[#c4ff0d] hover:underline">
              support@yourbank.com
            </a>
          </p>

          <div className="space-y-4">
            {displayedFaqs.map((faq, index) => (
              <div key={index} className="card">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex justify-between items-start text-left"
                >
                  <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                  <svg
                    className={`w-6 h-6 text-[#c4ff0d] flex-shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="mt-4 pt-4 border-t border-gray-800 animate-fadeIn">
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {!showAll && (
            <div className="mt-8 text-center">
              <button onClick={() => setShowAll(true)} className="btn-secondary">
                Загрузите все часто задаваемые вопросы
                <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  )
}
