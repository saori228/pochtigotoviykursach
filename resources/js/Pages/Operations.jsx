"use client"

import { Head, Link } from "@inertiajs/react"
import MainLayout from "@/Layouts/MainLayout"

export default function Operations({ auth, operations }) {
  const OPERATION_META = {
    credit_application: { icon: "document", amountDirection: 0, label: "Заявка на кредит" },
    credit_card_application: { icon: "document", amountDirection: 0, label: "Заявка на кредитную карту" },
    credit_payment: { icon: "outgoing", amountDirection: -1, label: "Платеж по кредиту" },
    card_payment: { icon: "outgoing", amountDirection: -1, label: "Пополнение кредитной карты" },
    card_withdrawal: { icon: "outgoing", amountDirection: -1, label: "Снятие с кредитной карты" },
    transfer: { icon: "outgoing", amountDirection: -1, label: "Перевод" },
    topup: { icon: "incoming", amountDirection: 1, label: "Пополнение" },
    credit_transfer: { icon: "outgoing", amountDirection: -1, label: "Перевод" },
    notification: { icon: "notification", amountDirection: 0, label: "Уведомление" },
  }

  const getOperationMeta = (type) => {
    return OPERATION_META[type] || { icon: "info", amountDirection: 0, label: type }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
      case "completed":
        return "text-green-400"
      case "rejected":
      case "cancelled":
        return "text-red-400"
      case "pending":
        return "text-yellow-400"
      case "failed":
        return "text-red-400"
      default:
        return "text-neutral-400"
    }
  }

  const getStatusText = (status) => {
    const statusMap = {
      approved: "Одобрено",
      rejected: "Отклонено",
      pending: "В обработке",
      completed: "Завершено",
      cancelled: "Отменено",
      failed: "Ошибка",
    }
    return statusMap[status] || status
  }

  const renderIcon = (iconType) => {
    switch (iconType) {
      case "incoming":
        return (
          <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z"
              clipRule="evenodd"
            />
          </svg>
        )
      case "outgoing":
        return (
          <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-5a1 1 0 10-2 0v-3.586L7.707 10.707a1 1 0 11-1.414-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 9.414V13z"
              clipRule="evenodd"
            />
          </svg>
        )
      case "notification":
        return (
          <svg className="w-5 h-5 text-lime-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11c0-2.485-1.355-4.675-3.5-5.74V5a1.5 1.5 0 10-3 0v.26C9.355 6.325 8 8.515 8 11v3.159c0 .538-.214 1.055-.595 1.436L6 17h5m4 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        )
      case "document":
        return (
          <svg className="w-5 h-5 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15.75 2.25h-7.5A1.5 1.5 0 006.75 3.75v16.5a1.5 1.5 0 001.5 1.5h7.5a1.5 1.5 0 001.5-1.5V3.75a1.5 1.5 0 00-1.5-1.5zM9 7.5h6M9 12h6M9 16.5h3"
            />
          </svg>
        )
      default:
        return (
          <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13 16h-1v-4h-1m1-4h.01M12 22a10 10 0 110-20 10 10 0 010 20z"
            />
          </svg>
        )
    }
  }

  const getAmountClass = (direction) => {
    if (direction > 0) return "text-green-400"
    if (direction < 0) return "text-red-400"
    return "text-neutral-200"
  }

  const formatAmount = (amount, direction) => {
    if (amount === null || typeof amount === "undefined") {
      return "—"
    }

    const numeric = Number(amount)
    const prefix = direction > 0 ? "+" : direction < 0 ? "-" : ""

    return `${prefix}${numeric.toLocaleString()} ₽`
  }

  return (
    <MainLayout auth={auth}>
      <Head title="Операции" />

      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold text-white">История операций</h1>
            <a
              href={route("operations.export")}
              className="px-6 py-3 bg-lime-400 hover:bg-lime-300 text-black font-medium rounded-lg transition-colors"
            >
              Экспорт в Excel
            </a>
          </div>

          <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
            {operations.data && operations.data.length > 0 ? (
              <div className="divide-y divide-neutral-800">
                {operations.data.map((operation) => {
                  const meta = getOperationMeta(operation.type)
                  const amountClass = getAmountClass(meta.amountDirection)
                  const amountText = formatAmount(operation.amount, meta.amountDirection)
                  const description = operation.description || meta.label

                  return (
                    <div key={operation.id} className="p-6 hover:bg-neutral-800/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="mt-1">{renderIcon(meta.icon)}</div>
                          <div>
                            <h3 className="text-white font-medium mb-1">{description}</h3>
                            <p className="text-neutral-400 text-sm">
                              {new Date(operation.created_at).toLocaleString("ru-RU", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-xl font-bold mb-1 ${amountClass}`}>{amountText}</p>
                          <p className={`text-sm ${getStatusColor(operation.status)}`}>
                            {getStatusText(operation.status)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="p-12 text-center">
                <svg
                  className="w-16 h-16 text-neutral-700 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p className="text-neutral-400 text-lg">Операций пока нет</p>
              </div>
            )}

            {/* Pagination */}
            {operations.data && operations.data.length > 0 && (
              <div className="p-6 border-t border-neutral-800 flex items-center justify-between">
                <div className="text-neutral-400 text-sm">
                  Показано {operations.from} - {operations.to} из {operations.total}
                </div>
                <div className="flex gap-2">
                  {operations.links.map((link, index) => (
                    <Link
                      key={index}
                      href={link.url || "#"}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        link.active
                          ? "bg-lime-400 text-black"
                          : link.url
                            ? "bg-neutral-800 text-white hover:bg-neutral-700"
                            : "bg-neutral-800 text-neutral-600 cursor-not-allowed"
                      }`}
                      disabled={!link.url}
                      dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 text-center">
            <Link href={route("dashboard")} className="text-lime-400 hover:text-lime-300 font-medium transition-colors">
              ← Вернуться в личный кабинет
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
