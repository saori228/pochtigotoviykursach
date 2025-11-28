"use client"

import { Head, useForm, router, usePage, Link } from "@inertiajs/react"

import MainLayout from "@/Layouts/MainLayout"
import { useEffect, useMemo, useState } from "react"

export default function Dashboard({
  auth,
  user,
  credit,
  creditCard,
  creditTransferableAmount,
  creditTransferTargetId,
  nextPayment,
  operations,
}) {
  const { url } = usePage()

  // ОТЛАДКА - выводим в консоль данные карты
  console.log('Dashboard props:', {
    creditCard,
    creditCardId: creditCard?.id,
    creditCardStatus: creditCard?.status,
    hasCardProduct: Boolean(creditCard)
  })

  const hasActiveCredit = Boolean(credit)
  const hasCardProduct = Boolean(creditCard)
  const availableCreditTransfer = Math.max(0, creditTransferableAmount ?? 0)
  const hasCreditProduct = availableCreditTransfer > 0
  const availableCardBalance = hasCardProduct ? Number(creditCard.available_balance) : 0

  const formatCurrency = (value) => {
    if (value === null || value === undefined) {
      return "0"
    }
    const number = Number(value)
    if (Number.isNaN(number)) {
      return value
    }
    return number.toLocaleString("ru-RU")
  }

  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [showTopUpModal, setShowTopUpModal] = useState(false)

  const {
    data: profileData,
    setData: setProfileData,
    put: updateProfile,
    processing: profileProcessing,
  } = useForm({
    first_name: user.first_name || "",
    last_name: user.last_name || "",
    patronymic: user.patronymic || "",
    phone: user.phone || "",
    passport_data: user.passport_data || "",
    birth_date: user.birth_date || "",
    inn: user.inn || "",
  })

  const defaultTransferProduct = hasCardProduct ? "credit_card" : hasCreditProduct ? "credit" : ""
  const defaultTopUpProduct = hasActiveCredit ? "credit" : hasCardProduct ? "credit_card" : ""

  const transferForm = useForm({
    product_type: defaultTransferProduct,
    recipient_phone: "",
    amount: "",
    description: "",
  })

  transferForm.transform((data) => ({
    amount: data.amount,
    recipient_phone: data.recipient_phone,
    description: data.description || "",
  }))

  const transferData = transferForm.data
  const setTransferData = transferForm.setData
  const submitTransfer = transferForm.post
  const transferProcessing = transferForm.processing
  const resetTransfer = transferForm.reset
  const transferErrors = transferForm.errors
  const setTransferError = transferForm.setError
  const clearTransferErrors = transferForm.clearErrors

  const {
    data: topUpData,
    setData: setTopUpData,
    post: submitTopUp,
    processing: topUpProcessing,
    reset: resetTopUp,
    errors: topUpErrors,
  } = useForm({
    product_type: defaultTopUpProduct,
    amount: "",
    card_number: "",
    description: "",
  })

  useEffect(() => {
    if (topUpData.product_type === "credit" && !hasActiveCredit) {
      setTopUpData("product_type", hasCardProduct ? "credit_card" : "")
    } else if (topUpData.product_type === "credit_card" && !hasCardProduct) {
      setTopUpData("product_type", hasActiveCredit ? "credit" : "")
    } else if (!topUpData.product_type && (hasActiveCredit || hasCardProduct)) {
      setTopUpData("product_type", defaultTopUpProduct)
    }
  }, [topUpData.product_type, hasActiveCredit, hasCardProduct, defaultTopUpProduct, setTopUpData])

  useEffect(() => {
    if (transferData.product_type === "credit" && (!hasCreditProduct || !creditTransferTargetId)) {
      setTransferData("product_type", hasCardProduct ? "credit_card" : "")
    } else if (transferData.product_type === "credit_card" && !hasCardProduct) {
      setTransferData("product_type", hasCreditProduct ? "credit" : "")
    } else if (!transferData.product_type && (hasCreditProduct || hasCardProduct)) {
      setTransferData("product_type", defaultTransferProduct)
    }
  }, [
    transferData.product_type,
    hasCreditProduct,
    hasCardProduct,
    defaultTransferProduct,
    creditTransferTargetId,
    setTransferData,
  ])

  const topUpOptions = useMemo(() => {
    const options = []
    if (hasActiveCredit) {
      options.push({
        value: "credit",
        title: "Кредит наличными",
        subtitle: `Остаток к погашению: ${formatCurrency(credit.remaining_amount)} ₽`,
      })
    }
    if (hasCardProduct) {
      options.push({
        value: "credit_card",
        title: "Кредитная карта",
        subtitle: `Долг: ${formatCurrency(creditCard.debt)} ₽`,
      })
    }
    return options
  }, [hasActiveCredit, hasCardProduct, credit, creditCard])

  const transferOptions = useMemo(() => {
    const options = []
    if (hasCreditProduct && creditTransferTargetId) {
      options.push({
        value: "credit",
        title: "Кредит наличными",
        subtitle: `Доступно: ${formatCurrency(availableCreditTransfer)} ₽`,
      })
    }
    if (hasCardProduct) {
      options.push({
        value: "credit_card",
        title: "Кредитная карта",
        subtitle: `Доступно: ${formatCurrency(availableCardBalance)} ₽`,
      })
    }
    return options
  }, [hasCreditProduct, hasCardProduct, availableCreditTransfer, availableCardBalance, creditTransferTargetId])

  const canSubmitTopUp =
  !topUpProcessing &&
  Boolean(
    topUpData.product_type &&
      topUpOptions.find((option) => option.value === topUpData.product_type) &&
      topUpData.amount
  )

  const canSubmitTransfer =
    !transferProcessing &&
    Boolean(
      transferData.product_type &&
        transferOptions.find((option) => option.value === transferData.product_type) &&
        transferData.amount &&
        transferData.recipient_phone &&
        (transferData.product_type !== "credit" || creditTransferTargetId),
    )

  const resetTransferForm = () => {
    resetTransfer()
    setTransferData("product_type", defaultTransferProduct)
  }

  const resetTopUpForm = () => {
    resetTopUp()
    setTopUpData("product_type", defaultTopUpProduct)
  }

  const validateProfileData = () => {
    const phoneRegex = /^\+7[0-9]{10}$/
    const passportRegex = /^[0-9]{4}\s[0-9]{6}$/
    const innRegex = /^[0-9]{12}$/

    if (!profileData.first_name?.trim()) return false
    if (!profileData.last_name?.trim()) return false
    if (!profileData.phone || !phoneRegex.test(profileData.phone)) return false
    if (!profileData.passport_data || !passportRegex.test(profileData.passport_data)) return false
    if (!profileData.birth_date) return false
    if (profileData.inn && !innRegex.test(profileData.inn)) return false

    return true
  }

  const handleProfileUpdate = (e) => {
    e.preventDefault()
    if (!validateProfileData()) {
      return
    }
    updateProfile(window.route("dashboard.update-profile"), {
      onSuccess: () => setIsEditingProfile(false),
    })
  }

  const isProfileValid = validateProfileData()

  const handleTransfer = (e) => {
    e.preventDefault()
    
    // ИСПРАВЛЕНИЕ: Добавляем проверку наличия карты и её ID
    if (transferData.product_type === "credit_card" && hasCardProduct && creditCard && creditCard.id) {
      console.log('Making transfer from card:', creditCard.id)
      
      submitTransfer(window.route("credit-cards.withdraw", creditCard.id), {
        preserveScroll: true,
        onSuccess: () => {
          setShowTransferModal(false)
          resetTransferForm()
          router.reload()
        },
        onError: (errors) => {
          console.log('Transfer errors:', errors)
          Object.entries(errors).forEach(([field, message]) => {
            setTransferError(field, message)
          })
        },
      })
    } else if (transferData.product_type === "credit" && hasCreditProduct && creditTransferTargetId) {
      submitTransfer(window.route("credits.transfer", creditTransferTargetId), {
        preserveScroll: true,
        onSuccess: () => {
          setShowTransferModal(false)
          resetTransferForm()
          router.reload()
        },
      })
    } else {
      // Если карта не найдена, показываем ошибку
      alert('Кредитная карта не найдена или не активна. Пожалуйста, убедитесь что карта одобрена и активна.')
      console.error('Credit card not found for transfer:', {
        hasCardProduct,
        creditCard,
        creditCardId: creditCard?.id
      })
    }
  }

  const handleTopUp = (e) => {
    e.preventDefault()
    if (topUpData.product_type === "credit" && hasActiveCredit) {
      submitTopUp(window.route("credits.payment", credit.id), {
        preserveScroll: true,
        onSuccess: () => {
          setShowTopUpModal(false)
          resetTopUpForm()
        },
      })
    } else if (topUpData.product_type === "credit_card" && hasCardProduct && creditCard && creditCard.id) {
      submitTopUp(window.route("credit-cards.payment", creditCard.id), {
        preserveScroll: true,
        onSuccess: () => {
          setShowTopUpModal(false)
          resetTopUpForm()
        },
      })
    }
  }

  const maskPassport = (passportData) => {
    if (!passportData) {
      return "•••• •• •••••"
    }

    const digits = passportData.replace(/\D/g, "")
    if (digits.length < 10) {
      return "•••• •• •••••"
    }

    const series = digits.slice(0, 4)
    const number = digits.slice(4, 10)

    return `${series.slice(0, 2)}•• ${series.slice(-2)} ${number.slice(0, 2)}•• ${number.slice(-2)}`
  }

  const maskPhone = (phone) => {
    if (!phone) return "+7•• •• •• 43"
    return `${phone.slice(0, 4)}•• •• •• ${phone.slice(-2)}`
  }

  const formatBirthDate = (birthDate) => {
    if (!birthDate) {
      return "Не указана"
    }

    const date = new Date(birthDate)
    if (Number.isNaN(date.getTime())) {
      return birthDate
    }

    return date.toLocaleDateString("ru-RU")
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
    }
    return statusMap[status] || status
  }

  const isIncomingOperation = (type) => {
    const incoming = ["credit_payment", "card_payment", "topup", "notification"]
    return incoming.includes(type)
  }

  return (
    <MainLayout auth={auth}>
      <Head title="Личный кабинет" />

      {/* ОТЛАДКА - временно показываем информацию о карте
      {creditCard && (
        <div className="bg-blue-500 text-white p-2 text-center">
          Карта найдена: ID={creditCard.id}, Статус: {creditCard.status}, Баланс: {creditCard.available_balance} ₽
        </div>
      )} */}

      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              {/* User Profile Card */}
              <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Учетные данные</h2>
                  {!isEditingProfile && (
                    <button
                      onClick={() => setIsEditingProfile(true)}
                      className="text-neutral-400 hover:text-lime-400 transition-colors"
                    >
                      Изменить
                    </button>
                  )}
                </div>

                {isEditingProfile ? (
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={profileData.last_name}
                        onChange={(e) => setProfileData("last_name", e.target.value)}
                        placeholder="Фамилия"
                        className="px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                      />
                      <input
                        type="text"
                        value={profileData.first_name}
                        onChange={(e) => setProfileData("first_name", e.target.value)}
                        placeholder="Имя"
                        className="px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                      />
                    </div>
                    <input
                      type="text"
                      value={profileData.patronymic}
                      onChange={(e) => setProfileData("patronymic", e.target.value)}
                      placeholder="Отчество"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData("phone", e.target.value)}
                      placeholder="Номер телефона"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    <input
                      type="text"
                      value={profileData.passport_data}
                      onChange={(e) => setProfileData("passport_data", e.target.value)}
                      placeholder="Паспорт (серия и номер)"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    <input
                      type="date"
                      value={profileData.birth_date || ""}
                      onChange={(e) => setProfileData("birth_date", e.target.value)}
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
                    />
                    <input
                      type="text"
                      value={profileData.inn}
                      onChange={(e) => setProfileData("inn", e.target.value)}
                      placeholder="ИНН для бизнеса"
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                    />
                    <div className="flex gap-4">
                      <button
                        type="submit"
                        disabled={profileProcessing || !isProfileValid}
                        className="flex-1 py-3 bg-lime-400 hover:bg-lime-300 text-black font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Сохранить
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditingProfile(false)}
                        className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors"
                      >
                        Отмена
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">ФИО:</span>
                      <span className="text-white font-medium">
                        {user.last_name} {user.first_name} {user.patronymic}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Паспортные данные:</span>
                      <span className="text-white font-medium">
                        {maskPassport(user.passport_data)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Номер телефона:</span>
                      <span className="text-white font-medium">
                        {user.phone ? `${user.phone.slice(0, 4)}•• •• •• ${user.phone.slice(-2)}` : "+7•• •• •• 43"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">email:</span>
                      <span className="text-white font-medium">{user.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Дата рождения:</span>
                      <span className="text-white font-medium">{formatBirthDate(user.birth_date)}</span>
                    </div>
                    {user.inn && (
                      <div className="flex justify-between">
                        <span className="text-neutral-400">ИНН для бизнеса:</span>
                        <span className="text-white font-medium">{user.inn}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Credit Card Info */}
              {creditCard && (
                <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800">
                  <h2 className="text-3xl font-bold text-white mb-6">Кредитная карта</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Кредитный лимит:</span>
                      <span className="text-white font-medium text-lg">
                        {formatCurrency(creditCard.credit_limit)} ₽
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Доступно для перевода:</span>
                      <span className="text-white font-medium text-lg">{formatCurrency(creditCard.available_balance)} ₽</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Долг:</span>
                      <span className="text-white font-medium text-lg">{formatCurrency(creditCard.debt)} ₽</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                    <Link
                      href={window.route("credit-cards.details", creditCard.id)}
                      className="text-lime-400 hover:text-lime-300 text-sm font-medium transition-colors"
                    >
                      Тариф
                    </Link>
                    <span className="text-white text-sm">
                      Беспроцентный период {creditCard.tariff?.grace_period_days || 0} дней
                    </span>
                  </div>
                </div>
              )}

              {/* Credit Info */}
              {credit && (
                <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800">
                  <h2 className="text-3xl font-bold text-white mb-6">Кредит наличными</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Сумма кредита:</span>
                      <span className="text-white font-medium text-lg">{formatCurrency(credit.amount)} ₽</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Осталось заплатить</span>
                      <span className="text-white font-medium text-lg">{formatCurrency(credit.remaining_amount)} ₽</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Следующий платёж</span>
                      <span className="text-white font-medium text-lg">
                        {nextPayment?.payment_amount ? formatCurrency(nextPayment.payment_amount) : "0"} ₽
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Доступно к переводу</span>
                      <span className="text-white font-medium text-lg">
                        {formatCurrency(availableCreditTransfer)} ₽
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                    <Link
                      href={window.route("credits.details", credit.id)}
                      className="text-lime-400 hover:text-lime-300 text-sm font-medium transition-colors"
                    >
                      Тариф
                    </Link>
                    <Link
                      href={window.route("credits.schedule", credit.id)}
                      className="text-lime-400 hover:text-lime-300 text-sm font-medium transition-colors"
                    >
                      График платежей
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Recent Operations */}
              <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Последние операции</h2>
                  <button
                    onClick={() => router.visit(window.route("operations.index"))}
                    className="text-lime-400 hover:text-lime-300 text-sm font-medium transition-colors"
                  >
                    Подробнее
                  </button>
                </div>

                <div className="space-y-3">
                  {operations && operations.length > 0 ? (
                    operations.map((operation) => (
                      <div
                        key={operation.id}
                        className="flex items-center justify-between py-3 border-b border-neutral-800 last:border-0"
                      >
                        <div>
                          <p className="text-white font-medium text-sm">{operation.description}</p>
                          <p className="text-neutral-400 text-xs mt-1">
                            {new Date(operation.created_at).toLocaleDateString("ru-RU")}
                          </p>
                        </div>
                        <div className="text-right">
                          <p
                            className={`font-bold ${
                              isIncomingOperation(operation.type) ? "text-green-400" : "text-red-400"
                            }`}
                          >
                            {isIncomingOperation(operation.type) ? "+" : "-"}
                            {formatCurrency(operation.amount)} ₽
                          </p>
                          <p className={`text-xs mt-1 ${getStatusColor(operation.status)}`}>
                            {getStatusText(operation.status)}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-neutral-400 text-center py-8">Операций пока нет</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => router.visit(window.route("logout"), { method: "post" })}
                  className="py-4 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg font-medium transition-colors"
                >
                  Выйти
                </button>
                <button
                  onClick={() => setShowTransferModal(true)}
                  className="py-4 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg font-medium transition-colors"
                >
                  Перевести
                </button>
                <button
                  onClick={() => setShowTopUpModal(true)}
                  className="py-4 bg-lime-400 hover:bg-lime-300 text-black rounded-lg font-medium transition-colors"
                >
                  Пополнить
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transfer Modal */}
      {showTransferModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-900 rounded-2xl p-8 max-w-md w-full border border-neutral-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Перевод</h3>
              <button
                onClick={() => setShowTransferModal(false)}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleTransfer} className="space-y-4">
              <div>
                <p className="text-sm text-neutral-400 mb-2">Выберите продукт</p>
                {transferOptions.length > 0 ? (
                  <div className="space-y-2">
                    {transferOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-start gap-3 rounded-2xl border px-4 py-3 cursor-pointer transition-colors ${
                          transferData.product_type === option.value
                            ? "border-lime-400 bg-neutral-800/80"
                            : "border-neutral-800 bg-neutral-900"
                        }`}
                      >
                        <input
                          type="radio"
                          className="mt-1"
                          checked={transferData.product_type === option.value}
                          onChange={() => setTransferData("product_type", option.value)}
                        />
                        <div>
                          <p className="text-white font-medium">{option.title}</p>
                          <p className="text-xs text-neutral-400">{option.subtitle}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-red-400">Нет доступных продуктов для перевода</p>
                )}
              </div>

              <div>
              <input
                type="tel"
                value={transferData.recipient_phone}
                onChange={(e) => setTransferData("recipient_phone", e.target.value)}
                placeholder="Номер телефона получателя"
                  pattern="\+7\d{10}"
                  maxLength={12}
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
              />
                {transferErrors.recipient_phone && (
                  <p className="text-sm text-red-400 mt-2">{transferErrors.recipient_phone}</p>
                )}
                {!transferErrors.recipient_phone && (
                  <p className="text-xs text-neutral-500 mt-2">Формат: +7XXXXXXXXXX</p>
                )}
              </div>

              <div>
              <input
                type="number"
                step="0.01"
                value={transferData.amount}
                onChange={(e) => setTransferData("amount", e.target.value)}
                placeholder="Сумма"
                min="0.01"
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
              />
                {transferErrors.amount && <p className="text-sm text-red-400 mt-2">{transferErrors.amount}</p>}
              </div>

              <div>
              <input
                type="text"
                value={transferData.description}
                onChange={(e) => setTransferData("description", e.target.value)}
                placeholder="Комментарий (необязательно)"
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
              />
                {transferErrors.description && (
                  <p className="text-sm text-red-400 mt-2">{transferErrors.description}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={!canSubmitTransfer}
                className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50"
              >
                {transferProcessing ? "Отправка..." : "Перевести"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Top Up Modal */}
      {showTopUpModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-900 rounded-2xl p-8 max-w-md w-full border border-neutral-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Пополнение</h3>
              <button
                onClick={() => setShowTopUpModal(false)}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleTopUp} className="space-y-4">
              <div>
                <p className="text-sm text-neutral-400 mb-2">Выберите продукт</p>
                {topUpOptions.length > 0 ? (
                  <div className="space-y-2">
                    {topUpOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-start gap-3 rounded-2xl border px-4 py-3 cursor-pointer transition-colors ${
                          topUpData.product_type === option.value
                            ? "border-lime-400 bg-neutral-800/80"
                            : "border-neutral-800 bg-neutral-900"
                        }`}
                      >
                        <input
                          type="radio"
                          className="mt-1"
                          checked={topUpData.product_type === option.value}
                          onChange={() => setTopUpData("product_type", option.value)}
                        />
                        <div>
                          <p className="text-white font-medium">{option.title}</p>
                          <p className="text-xs text-neutral-400">{option.subtitle}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-red-400">Нет продуктов, доступных для пополнения</p>
                )}
              </div>

              {/* {topUpData.product_type === "credit_card" && (
                <div>
              <input
                type="text"
                value={topUpData.card_number}
                onChange={(e) => setTopUpData("card_number", e.target.value)}
                    placeholder="Номер карты списания"
                maxLength="16"
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
              />
                  {topUpErrors.card_number && (
                    <p className="text-sm text-red-400 mt-2">{topUpErrors.card_number}</p>
                  )}
                </div>
              )} */}

              <div>
              <input
                type="number"
                step="0.01"
                value={topUpData.amount}
                onChange={(e) => setTopUpData("amount", e.target.value)}
                placeholder="Сумма"
                min="0.01"
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
              />
                {topUpErrors.amount && <p className="text-sm text-red-400 mt-2">{topUpErrors.amount}</p>}
              </div>

              <div>
                <input
                  type="text"
                  value={topUpData.description}
                  onChange={(e) => setTopUpData("description", e.target.value)}
                  placeholder="Комментарий (необязательно)"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-lime-400"
                />
                {topUpErrors.description && (
                  <p className="text-sm text-red-400 mt-2">{topUpErrors.description}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={!canSubmitTopUp}
                className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50"
              >
                {topUpProcessing ? "Обработка..." : "Пополнить"}
              </button>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  )
}