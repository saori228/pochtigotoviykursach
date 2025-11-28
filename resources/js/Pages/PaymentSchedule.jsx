"use client"

import { Head, Link, useForm } from "@inertiajs/react"

import MainLayout from "@/Layouts/MainLayout"
import { useState } from "react"

export default function PaymentSchedule({ auth, credit }) {
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  const { data, setData, post, processing } = useForm({
    amount: "",
  })

  const handlePayment = (e) => {
    e.preventDefault()
    post(window.route("credits.payment", credit.id), {
      onSuccess: () => {
        setShowPaymentModal(false)
        setData("amount", "")
      },
    })
  }

  const getStatusColor = (isPaid) => {
    return isPaid ? "text-green-400" : "text-yellow-400"
  }

  const totalPaid = credit.payment_schedules?.filter((s) => s.is_paid).length || 0
  const totalPayments = credit.payment_schedules?.length || 0
  const progressPercent = totalPayments > 0 ? (totalPaid / totalPayments) * 100 : 0

  return (
    <MainLayout auth={auth}>
      <Head title="График платежей" />

      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <Link
              href={window.route("dashboard")}
              className="text-lime-400 hover:text-lime-300 font-medium transition-colors inline-flex items-center gap-2 mb-4"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Назад в личный кабинет
            </Link>
            <h1 className="text-4xl font-bold text-white">График платежей</h1>
          </div>

          {/* Credit Summary */}
          <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800 mb-8">
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <p className="text-neutral-400 text-sm mb-1">Сумма кредита</p>
                <p className="text-white text-2xl font-bold">{credit.amount.toLocaleString()} ₽</p>
              </div>
              <div>
                <p className="text-neutral-400 text-sm mb-1">Осталось заплатить</p>
                <p className="text-white text-2xl font-bold">{credit.remaining_amount.toLocaleString()} ₽</p>
              </div>
              <div>
                <p className="text-neutral-400 text-sm mb-1">Ежемесячный платеж</p>
                <p className="text-white text-2xl font-bold">{credit.monthly_payment.toLocaleString()} ₽</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-neutral-400 text-sm">Прогресс погашения</span>
                <span className="text-white font-medium">
                  {totalPaid} из {totalPayments} платежей
                </span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-lime-400 h-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => setShowPaymentModal(true)}
              className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors"
            >
              Внести платеж
            </button>
          </div>

          {/* Payment Schedule Table */}
          <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-300">№</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-300">Дата платежа</th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-neutral-300">Сумма платежа</th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-neutral-300">Основной долг</th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-neutral-300">Проценты</th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-neutral-300">Остаток</th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-neutral-300">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {credit.payment_schedules?.map((schedule) => (
                    <tr key={schedule.id} className={schedule.is_paid ? "bg-neutral-800/30" : ""}>
                      <td className="px-6 py-4 text-white">{schedule.payment_number}</td>
                      <td className="px-6 py-4 text-white">
                        {new Date(schedule.payment_date).toLocaleDateString("ru-RU")}
                      </td>
                      <td className="px-6 py-4 text-right text-white font-medium">
                        {schedule.payment_amount.toLocaleString()} ₽
                      </td>
                      <td className="px-6 py-4 text-right text-neutral-300">
                        {schedule.principal_amount.toLocaleString()} ₽
                      </td>
                      <td className="px-6 py-4 text-right text-neutral-300">
                        {schedule.interest_amount.toLocaleString()} ₽
                      </td>
                      <td className="px-6 py-4 text-right text-neutral-300">
                        {schedule.remaining_balance.toLocaleString()} ₽
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`text-sm font-medium ${getStatusColor(schedule.is_paid)}`}>
                          {schedule.is_paid ? "Оплачено" : "Ожидается"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                <label className="block text-sm font-medium text-neutral-300 mb-2">Сумма платежа</label>
                <input
                  type="number"
                  step="0.01"
                  value={data.amount}
                  onChange={(e) => setData("amount", e.target.value)}
                  placeholder="Введите сумму"
                  min="0.01"
                  max={credit.remaining_amount}
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                />
                <p className="mt-2 text-sm text-neutral-400">
                  Осталось заплатить: {credit.remaining_amount.toLocaleString()} ₽
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setData("amount", credit.monthly_payment.toString())}
                  className="flex-1 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-sm rounded-lg transition-colors"
                >
                  Ежемесячный
                </button>
                <button
                  type="button"
                  onClick={() => setData("amount", credit.remaining_amount.toString())}
                  className="flex-1 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-sm rounded-lg transition-colors"
                >
                  Полностью
                </button>
              </div>

              <button
                type="submit"
                disabled={processing || !data.amount}
                className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50"
              >
                {processing ? "Обработка..." : "Оплатить"}
              </button>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  )
}
