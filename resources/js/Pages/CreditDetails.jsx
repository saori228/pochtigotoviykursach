"use client"

import { Head, Link, router } from "@inertiajs/react"
import MainLayout from "@/Layouts/MainLayout"
import { useState } from "react"

export default function CreditDetails({ auth, credit }) {
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState("")

  const handlePayment = (e) => {
    e.preventDefault()
    router.post(window.route("credits.payment", credit.id), {
      amount: paymentAmount,
    })
    setPaymentAmount("")
    setShowPaymentModal(false)
  }

  const progressPercent =
    credit.amount > 0 ? Math.round(((credit.amount - credit.remaining_amount) / credit.amount) * 100) : 0

  return (
    <MainLayout auth={auth}>
      <Head title="Детали кредита" />

      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href={window.route("dashboard")}
            className="text-lime-400 hover:text-lime-300 font-medium transition-colors mb-8 inline-block"
          >
            ← Вернуться в личный кабинет
          </Link>

          <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800 mb-8">
            <h1 className="text-4xl font-bold text-white mb-8">Кредит наличными</h1>

            {/* Credit Stats */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Сумма кредита</p>
                <p className="text-3xl font-bold text-white">{credit.amount.toLocaleString()} ₽</p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Осталось заплатить</p>
                <p className="text-3xl font-bold text-red-400">{credit.remaining_amount.toLocaleString()} ₽</p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Ежемесячный платеж</p>
                <p className="text-3xl font-bold text-lime-400">{credit.monthly_payment?.toLocaleString() || 0} ₽</p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Следующий платеж</p>
                <p className="text-3xl font-bold text-white">
                  {credit.next_payment_date
                    ? new Date(credit.next_payment_date).toLocaleDateString("ru-RU")
                    : "Не установлен"}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-neutral-800 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-neutral-400 text-sm">Прогресс погашения</p>
                <p className="text-white font-bold">{progressPercent}%</p>
              </div>
              <div className="w-full bg-neutral-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-lime-400 h-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-3 text-sm">
                <span className="text-neutral-400">
                  Выплачено: {(credit.amount - credit.remaining_amount).toLocaleString()} ₽
                </span>
                <span className="text-neutral-400">Осталось: {credit.remaining_amount.toLocaleString()} ₽</span>
              </div>
            </div>

            {/* Tariff Info */}
            {credit.tariff && (
              <div className="bg-neutral-800 rounded-xl p-6 mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Условия кредита</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Тариф</p>
                    <p className="text-white font-semibold">{credit.tariff.name}</p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Процентная ставка</p>
                    <p className="text-white font-semibold">{credit.tariff.interest_rate}% годовых</p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Срок кредита</p>
                    <p className="text-white font-semibold">{credit.term_months} месяцев</p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Статус</p>
                    <p
                      className={`font-semibold ${
                        credit.status === "active"
                          ? "text-green-400"
                          : credit.status === "closed"
                            ? "text-blue-400"
                            : "text-red-400"
                      }`}
                    >
                      {credit.status === "active" ? "Активен" : credit.status === "closed" ? "Закрыт" : "Неактивен"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Link
                href={window.route("credits.schedule", credit.id)}
                className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors text-center"
              >
                График платежей
              </Link>
              <button
                onClick={() => setShowPaymentModal(true)}
                className="flex-1 py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors"
              >
                Внести платеж
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-900 rounded-2xl p-8 max-w-md w-full border border-neutral-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Внести платеж</h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm text-neutral-400 mb-2">Сумма платежа</label>
                <input
                  type="number"
                  step="0.01"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder="Введите сумму"
                  min="0.01"
                  max={credit.remaining_amount}
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                />
                <p className="text-xs text-neutral-400 mt-1">
                  Осталось заплатить: {credit.remaining_amount.toLocaleString()} ₽
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentAmount(credit.monthly_payment?.toString() || "0")}
                  className="flex-1 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-sm rounded-lg transition-colors"
                >
                  Ежемесячный
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentAmount(credit.remaining_amount.toString())}
                  className="flex-1 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-sm rounded-lg transition-colors"
                >
                  Полностью
                </button>
              </div>

              <button
                type="submit"
                disabled={!paymentAmount}
                className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50"
              >
                Оплатить
              </button>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  )
}
