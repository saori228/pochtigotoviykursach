"use client"

import { Head, router } from "@inertiajs/react"
import MainLayout from "@/Layouts/MainLayout"
import { useState } from "react"

export default function CreditCardDetails({ auth, creditCard, user }) {
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showCardDetails, setShowCardDetails] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState("")

  const handlePayment = (e) => {
    e.preventDefault()
    router.post(window.route("credit-cards.payment", creditCard.id), {
      amount: paymentAmount,
    })
    setPaymentAmount("")
    setShowPaymentModal(false)
  }

  const maskCardNumber = (cardNumber, showFull = false) => {
    if (!cardNumber) {
      return "**** **** **** ****"
    }

    const normalized = cardNumber.replace(/\s+/g, "")
    if (normalized.length < 8) {
      return "**** **** **** ****"
    }

    if (showFull) {
      return normalized.match(/.{1,4}/g)?.join(' ') || normalized
    }

    return `${normalized.slice(0, 4)} **** **** ${normalized.slice(-4)}`
  }

  const utilizationPercent = creditCard.credit_limit > 0
    ? Math.round(
        ((creditCard.credit_limit - creditCard.available_balance) / creditCard.credit_limit) * 100,
      )
    : 0

  return (
    <MainLayout auth={auth}>
      <Head title="Детали кредитной карты" />

      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.visit(window.route("dashboard"))}
            className="text-lime-400 hover:text-lime-300 font-medium transition-colors mb-8"
          >
            ← Вернуться в личный кабинет
          </button>

          <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800 mb-8">
            <h1 className="text-4xl font-bold text-white mb-8">Кредитная карта</h1>

            {/* Card Visual */}
            <div className="bg-gradient-to-br from-lime-400 to-lime-500 rounded-2xl p-8 text-black mb-8 shadow-lg">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <p className="text-sm opacity-75 mb-1">НОМЕР КАРТЫ</p>
                  <p className="text-2xl font-mono tracking-widest">
                    {showCardDetails && creditCard.card_number
                      ? creditCard.card_number.match(/.{1,4}/g)?.join(' ') || creditCard.card_number
                      : maskCardNumber(creditCard.card_number, false)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {showCardDetails && creditCard.cvv_code && (
                    <div className="bg-black/30 rounded px-3 py-2">
                      <p className="text-xs opacity-75 mb-1">CVV</p>
                      <p className="text-lg font-mono">{creditCard.cvv_code}</p>
                    </div>
                  )}
                  {!showCardDetails && (
                    <div className="w-12 h-8 bg-black opacity-20 rounded"></div>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs opacity-75 mb-1">ВЛАДЕЛЕЦ</p>
                  <p className="text-lg font-semibold uppercase">
                    {user ? `${user.last_name || ''} ${user.first_name || ''} ${user.patronymic || ''}`.trim() || user.name : 'CARDHOLDER NAME'}
                  </p>
                </div>
                <div>
                  <p className="text-xs opacity-75 mb-1">ДЕЙСТВИТЕЛЬНА</p>
                  <p className="text-lg font-mono">12/26</p>
                </div>
              </div>
            </div>

            {/* Card Stats */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Кредитный лимит</p>
                <p className="text-3xl font-bold text-white">{creditCard.credit_limit.toLocaleString()} ₽</p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Доступно</p>
                <p className="text-3xl font-bold text-lime-400">{creditCard.available_balance.toLocaleString()} ₽</p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Долг</p>
                <p className="text-3xl font-bold text-red-400">{creditCard.debt.toLocaleString()} ₽</p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <p className="text-neutral-400 text-sm mb-2">Использовано</p>
                <p className="text-3xl font-bold text-white">{utilizationPercent}%</p>
                <div className="w-full bg-neutral-700 rounded-full h-2 mt-3">
                  <div
                    className="bg-lime-400 h-2 rounded-full transition-all"
                    style={{ width: `${utilizationPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Tariff Info */}
            {creditCard.tariff && (
              <div className="bg-neutral-800 rounded-xl p-6 mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Условия карты</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Беспроцентный период</p>
                  <p className="text-white font-semibold">{creditCard.tariff.grace_period_days || 0} дней</p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Процентная ставка</p>
                    <p className="text-white font-semibold">{creditCard.tariff.interest_rate || 0}% годовых</p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Статус</p>
                    <p
                      className={`font-semibold ${creditCard.status === "active" ? "text-green-400" : "text-red-400"}`}
                    >
                      {creditCard.status === "active" ? "Активна" : "Неактивна"}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm mb-1">Дата платежа</p>
                    <p className="text-white font-semibold">
                      {creditCard.payment_due_date
                        ? new Date(creditCard.payment_due_date).toLocaleDateString("ru-RU")
                        : "Не установлена"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setShowCardDetails(!showCardDetails)}
                className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors"
              >
                {showCardDetails ? "Скрыть реквизиты карты" : "Посмотреть реквизиты карты"}
              </button>
              <button
                onClick={() => setShowPaymentModal(true)}
                disabled={creditCard.debt <= 0}
                className="flex-1 py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Пополнить карту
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
              <h3 className="text-2xl font-bold text-white">Пополнить карту</h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {creditCard.debt <= 0 ? (
              <div className="text-center py-4">
                <p className="text-red-400 font-medium">Долга нет, пополнение недоступно</p>
              </div>
            ) : (
              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                  <label className="block text-sm text-neutral-400 mb-2">Сумма платежа</label>
                  <input
                    type="number"
                    step="0.01"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    placeholder={`Минимум долга: ₽${creditCard.debt.toLocaleString()}`}
                    min="0.01"
                    max={creditCard.debt}
                    className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                  />
                  <p className="text-xs text-neutral-400 mt-1">Текущий долг: {creditCard.debt.toLocaleString()} ₽</p>
                </div>
                <button
                  type="submit"
                  disabled={!paymentAmount}
                  className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50"
                >
                  Пополнить
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </MainLayout>
  )
}
