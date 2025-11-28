"use client"

import { Head, useForm, router } from "@inertiajs/react"
import MainLayout from "@/Layouts/MainLayout"
import { useState } from "react"

export default function CreditApplicationPage({ auth, tariffs, type = "credit" }) {
  const [currentStep, setCurrentStep] = useState(1)

  const {
    data: applicationData,
    setData: setApplicationData,
    post: submitApplication,
    processing: applicationProcessing,
    errors: applicationErrors,
  } = useForm({
    tariff_id: "",
    amount: "",
    term_months: "",
    purpose: "",
    employment_type: "employed",
    company_name: "",
    monthly_income: "",
  })

  const handleApplicationSubmit = (e) => {
    e.preventDefault()

    const route = type === "credit" ? "credits.apply" : "credit-cards.apply"
    submitApplication(window.route(route), {
      onSuccess: () => {
        router.visit(window.route("dashboard"))
      },
    })
  }

  const handleBack = () => {
    router.visit(type === "credit" ? window.route("credits") : window.route("conditions"))
  }

  return (
    <MainLayout auth={auth}>
      <Head title={type === "credit" ? "Оформить кредит" : "Оформить кредитную карту"} />

      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-white">
                {type === "credit" ? "Оформление кредита" : "Оформление кредитной карты"}
              </h1>
              <div className="text-sm text-neutral-400">Шаг {currentStep} из 2</div>
            </div>

            <form onSubmit={handleApplicationSubmit} className="space-y-6">
              {currentStep === 1 ? (
                <>
                  <div>
                    <label className="block text-white font-medium mb-2">Выберите тариф</label>
                    <select
                      value={applicationData.tariff_id}
                      onChange={(e) => setApplicationData("tariff_id", e.target.value)}
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
                    >
                      <option value="">Выберите тариф...</option>
                      {tariffs.map((tariff) => (
                        <option key={tariff.id} value={tariff.id}>
                          {tariff.name} ({tariff.interest_rate}% годовых)
                        </option>
                      ))}
                    </select>
                    {applicationErrors.tariff_id && (
                      <p className="text-red-400 text-sm mt-1">{applicationErrors.tariff_id}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Сумма кредита</label>
                    <input
                      type="number"
                      value={applicationData.amount}
                      onChange={(e) => setApplicationData("amount", e.target.value)}
                      placeholder="Введите сумму"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    {applicationErrors.amount && (
                      <p className="text-red-400 text-sm mt-1">{applicationErrors.amount}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Срок (месяцы)</label>
                    <input
                      type="number"
                      value={applicationData.term_months}
                      onChange={(e) => setApplicationData("term_months", e.target.value)}
                      placeholder="Введите срок"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    {applicationErrors.term_months && (
                      <p className="text-red-400 text-sm mt-1">{applicationErrors.term_months}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Назначение кредита</label>
                    <input
                      type="text"
                      value={applicationData.purpose}
                      onChange={(e) => setApplicationData("purpose", e.target.value)}
                      placeholder="Например: автомобиль, ремонт"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    {applicationErrors.purpose && (
                      <p className="text-red-400 text-sm mt-1">{applicationErrors.purpose}</p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-white font-medium mb-2">Тип занятости</label>
                    <select
                      value={applicationData.employment_type}
                      onChange={(e) => setApplicationData("employment_type", e.target.value)}
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
                    >
                      <option value="employed">Наемный работник</option>
                      <option value="self_employed">Самозанятый</option>
                      <option value="entrepreneur">Предприниматель</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Компания/Организация</label>
                    <input
                      type="text"
                      value={applicationData.company_name}
                      onChange={(e) => setApplicationData("company_name", e.target.value)}
                      placeholder="Введите название компании"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    {applicationErrors.company_name && (
                      <p className="text-red-400 text-sm mt-1">{applicationErrors.company_name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Ежемесячный доход</label>
                    <input
                      type="number"
                      value={applicationData.monthly_income}
                      onChange={(e) => setApplicationData("monthly_income", e.target.value)}
                      placeholder="Введите доход"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    {applicationErrors.monthly_income && (
                      <p className="text-red-400 text-sm mt-1">{applicationErrors.monthly_income}</p>
                    )}
                  </div>
                </>
              )}

              <div className="flex gap-4 pt-4">
                {currentStep === 2 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Назад
                  </button>
                )}
                {currentStep === 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="flex-1 py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors"
                  >
                    Далее
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={applicationProcessing}
                    className="flex-1 py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50"
                  >
                    {applicationProcessing ? "Отправка..." : "Отправить заявку"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
