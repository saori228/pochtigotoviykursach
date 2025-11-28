"use client"

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout"
import { Head, router, useForm, Link } from "@inertiajs/react"
import { useMemo, useState } from "react"

export default function AdminApplications({ credits, creditCards, creditTariffs, cardTariffs, search }) {
  const [selectedCredit, setSelectedCredit] = useState(null)
  const [selectedCard, setSelectedCard] = useState(null)
  const [searchQuery, setSearchQuery] = useState(search || "")
  const creditList = Array.isArray(credits)
    ? credits
    : Array.isArray(credits?.data)
      ? credits.data
      : []
  const cardList = Array.isArray(creditCards)
    ? creditCards
    : Array.isArray(creditCards?.data)
      ? creditCards.data
      : []

  const EMPLOYMENT_LABELS = useMemo(
    () => ({
      employed: "Наёмный работник",
      self_employed: "Самозанятый",
      entrepreneur: "Предприниматель",
      unemployed: "Безработный",
    }),
    [],
  )

  const STATUS_LABELS = useMemo(
    () => ({
      pending: { label: "В обработке", className: "text-orange-600" },
      approved: { label: "Одобрено", className: "text-green-600" },
      active: { label: "Активен", className: "text-green-600" },
      rejected: { label: "Отклонён", className: "text-red-500" },
      cancelled: { label: "Отменён", className: "text-gray-500" },
      completed: { label: "Завершён", className: "text-gray-500" },
    }),
    [],
  )

  const formatStatus = (status) => STATUS_LABELS[status] || { label: status, className: "text-gray-500" }

  const formatCompany = (application) => {
    if (application.company_name) {
      return application.company_name
    }
    return EMPLOYMENT_LABELS[application.employment_type] || "Не указано"
  }

  const {
    data: creditData,
    setData: setCreditData,
    post: postCredit,
    processing: processingCredit,
  } = useForm({
    tariff_id: "",
    term_months: "",
    amount: "",
  })

  const {
    data: cardData,
    setData: setCardData,
    post: postCard,
    processing: processingCard,
  } = useForm({
    tariff_id: "",
    credit_limit: "",
  })

  const handleApproveCredit = (credit) => {
    setSelectedCredit(credit)
    setCreditData({
      tariff_id: "",
      term_months: credit.requested_term_months || "",
      amount: credit.amount,
    })
  }

  const submitApproveCredit = (e) => {
    e.preventDefault()
    postCredit(window.route("admin.credits.approve", selectedCredit.id), {
      onSuccess: () => setSelectedCredit(null),
    })
  }

  const handleRejectCredit = (creditId) => {
    if (confirm("Вы уверены, что хотите отклонить эту заявку?")) {
      router.post(window.route("admin.credits.reject", creditId))
    }
  }

  const handleApproveCreditCard = (card) => {
    setSelectedCard(card)
    setCardData({
      tariff_id: "",
      credit_limit: card.credit_limit,
    })
  }

  const submitApproveCreditCard = (e) => {
    e.preventDefault()
    postCard(window.route("admin.credit-cards.approve", selectedCard.id), {
      onSuccess: () => setSelectedCard(null),
    })
  }

  const handleRejectCreditCard = (cardId) => {
    if (confirm("Вы уверены, что хотите отклонить эту заявку?")) {
      router.post(window.route("admin.credit-cards.reject", cardId))
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    router.get(window.route("admin.applications"), { search: searchQuery }, { preserveState: true })
  }

  return (
    <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Заявки на кредиты и карты</h2>}>
      <Head title="Управление заявками" />

      <div className="py-12">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex gap-2">
              <Link
                href={window.route("admin.dashboard")}
                className="inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700"
              >
                ← Назад в админку
              </Link>
              <Link
                href={window.route("dashboard")}
                className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700"
              >
                Личный кабинет
              </Link>
            </div>

            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по имени или email..."
                className="px-4 py-2 border border-gray-300 rounded-md"
              />
              <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                Поиск
              </button>
            </form>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Заявки на кредиты</h3>
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse border border-gray-300 text-sm">
                  <thead>
                    <tr className="bg-gray-200 text-gray-700 text-xs uppercase tracking-wide">
                      <th className="border px-4 py-3 whitespace-nowrap text-center">ID</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-left">Пользователь</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-left">Email</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-right">Желаемая сумма</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-left">Компания / Занятость</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-center">Желаемый срок</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-right">Доход</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-center">Статус</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-center">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {creditList.length > 0 ? (
                      creditList.map((credit) => (
                        <tr key={credit.id}>
                          <td className="border px-4 py-3 text-center align-middle">{credit.id}</td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-gray-900">{credit.user.name}</td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-gray-600">{credit.user.email}</td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-right font-semibold">
                            {credit.amount.toLocaleString()} ₽
                          </td>
                          <td className="border px-4 py-3 align-middle">
                            <p className="font-medium text-gray-900">{formatCompany(credit)}</p>
                            {credit.company_name && (
                              <p className="text-xs text-gray-500">{EMPLOYMENT_LABELS[credit.employment_type]}</p>
                            )}
                          </td>
                          <td className="border px-4 py-3 text-center align-middle">
                            {credit.requested_term_months ? `${credit.requested_term_months} мес.` : "Не указано"}
                          </td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-right">
                            {credit.monthly_income?.toLocaleString() || "Не указано"} ₽
                          </td>
                          <td
                            className={`border px-4 py-3 whitespace-nowrap text-center font-bold min-w-[120px] ${formatStatus(credit.status).className}`}
                          >
                            {formatStatus(credit.status).label}
                          </td>
                          <td className="border px-4 py-3 align-middle min-w-[170px]">
                            <div className="flex items-center justify-center gap-2 flex-nowrap">
                              <button
                                onClick={() => handleApproveCredit(credit)}
                                className="bg-green-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-green-600 transition-colors"
                              >
                                Одобрить
                              </button>
                              <button
                                onClick={() => handleRejectCredit(credit.id)}
                                className="bg-red-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-600 transition-colors"
                              >
                                Отклонить
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="9" className="border px-4 py-8 text-center text-gray-500">
                          Нет заявок на кредиты
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Заявки на кредитные карты</h3>
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse border border-gray-300 text-sm">
                  <thead>
                    <tr className="bg-gray-200 text-gray-700 text-xs uppercase tracking-wide">
                      <th className="border px-4 py-3 whitespace-nowrap text-center">ID</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-left">Пользователь</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-left">Email</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-right">Желаемый лимит</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-left">Компания / Занятость</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-right">Доход</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-center">Статус</th>
                      <th className="border px-4 py-3 whitespace-nowrap text-center">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cardList.length > 0 ? (
                      cardList.map((card) => (
                        <tr key={card.id}>
                          <td className="border px-4 py-3 text-center align-middle">{card.id}</td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-gray-900">{card.user.name}</td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-gray-600">{card.user.email}</td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-right font-semibold">
                            {card.credit_limit.toLocaleString()} ₽
                          </td>
                          <td className="border px-4 py-3 align-middle">
                            <p className="font-medium text-gray-900">{formatCompany(card)}</p>
                            {card.company_name && (
                              <p className="text-xs text-gray-500">{EMPLOYMENT_LABELS[card.employment_type]}</p>
                            )}
                          </td>
                          <td className="border px-4 py-3 whitespace-nowrap align-middle text-right">
                            {card.monthly_income?.toLocaleString() || "Не указано"} ₽
                          </td>
                          <td
                            className={`border px-4 py-3 whitespace-nowrap text-center font-bold min-w-[120px] ${formatStatus(card.status).className}`}
                          >
                            {formatStatus(card.status).label}
                          </td>
                          <td className="border px-4 py-3 align-middle min-w-[170px]">
                            <div className="flex items-center justify-center gap-2 flex-nowrap">
                              <button
                                onClick={() => handleApproveCreditCard(card)}
                                className="bg-green-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-green-600 transition-colors"
                              >
                                Одобрить
                              </button>
                              <button
                                onClick={() => handleRejectCreditCard(card.id)}
                                className="bg-red-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-600 transition-colors"
                              >
                                Отклонить
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="border px-4 py-8 text-center text-gray-500">
                          Нет заявок на кредитные карты
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedCredit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Одобрить кредит</h3>
            <p className="mb-4 text-gray-600">
              Пользователь: {selectedCredit.user.name}
              <br />
              Желаемая сумма: {selectedCredit.amount.toLocaleString()} ₽
              <br />
              Желаемый срок: {selectedCredit.requested_term_months ? `${selectedCredit.requested_term_months} мес.` : "не указан"}
            </p>
            <form onSubmit={submitApproveCredit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Выберите тариф</label>
                <select
                  value={creditData.tariff_id}
                  onChange={(e) => setCreditData("tariff_id", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Выберите тариф</option>
                  {creditTariffs.map((tariff) => (
                    <option key={tariff.id} value={tariff.id}>
                      {tariff.name} ({tariff.interest_rate}%)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Сумма кредита (₽)</label>
                <input
                  type="number"
                  value={creditData.amount}
                  onChange={(e) => setCreditData("amount", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                  min="10000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Срок (месяцев)</label>
                <input
                  type="number"
                  value={creditData.term_months}
                  onChange={(e) => setCreditData("term_months", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                  min="3"
                  max="84"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={processingCredit}
                  className="flex-1 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 disabled:opacity-50"
                >
                  Одобрить
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCredit(null)}
                  className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedCard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Одобрить кредитную карту</h3>
            <p className="mb-4 text-gray-600">
              Пользователь: {selectedCard.user.name}
              <br />
              Желаемый лимит: {selectedCard.credit_limit.toLocaleString()} ₽
            </p>
            <form onSubmit={submitApproveCreditCard} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Выберите тариф</label>
                <select
                  value={cardData.tariff_id}
                  onChange={(e) => setCardData("tariff_id", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Выберите тариф</option>
                  {cardTariffs.map((tariff) => (
                    <option key={tariff.id} value={tariff.id}>
                      {tariff.name} ({tariff.interest_rate}%, {tariff.grace_period_days} дней)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Кредитный лимит (₽)</label>
                <input
                  type="number"
                  value={cardData.credit_limit}
                  onChange={(e) => setCardData("credit_limit", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                  min="10000"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={processingCard}
                  className="flex-1 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 disabled:opacity-50"
                >
                  Одобрить
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AuthenticatedLayout>
  )
}
