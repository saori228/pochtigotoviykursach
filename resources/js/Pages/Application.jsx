"use client"

import { Head, useForm, router } from "@inertiajs/react"
import MainLayout from "@/Layouts/MainLayout"
import { useMemo, useState } from "react"

const AMOUNT_LIMITS = {
  credit: { min: 50000, max: 5000000, label: "50 000 — 5 000 000 ₽" },
  credit_card: { min: 14000, max: 1000000, label: "14 000 — 1 000 000 ₽" },
}

export default function Application({ auth, creditTariffs, cardTariffs, hasCredit, hasCreditCard }) {
  const [productType, setProductType] = useState("credit")
  const [currentStep, setCurrentStep] = useState(1)
  const [stepError, setStepError] = useState(null)

  const { data, setData, post, processing, errors, reset } = useForm({
    product_type: "credit",
    amount: "",
    employment_type: "employed",
    company_name: "",
    monthly_income: "",
    requested_term_months: "",
  })

  const amountLimits = useMemo(() => AMOUNT_LIMITS[productType], [productType])
  const isCompanyFilled = Boolean(data.company_name?.trim())
  const isIncomeFilled = data.monthly_income !== "" && Number(data.monthly_income) >= 0
  const submitDisabled = processing || !isIncomeFilled || !isCompanyFilled

  const handleSwitchProduct = (type) => {
    setProductType(type)
    setCurrentStep(1)
    setStepError(null)
    setData((form) => ({
      ...form,
      product_type: type,
      amount: "",
      requested_term_months: "",
    }))
  }

  const handleNextStep = () => {
    const value = Number(data.amount)
    if (!value || Number.isNaN(value)) {
      setStepError("Введите сумму")
      return
    }

    if (value < amountLimits.min || value > amountLimits.max) {
      setStepError(`Сумма должна быть в пределах ${amountLimits.label}`)
      return
    }

    setStepError(null)
    setCurrentStep(2)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!isIncomeFilled || !isCompanyFilled) {
      return
    }

    setData("product_type", productType)

    const routeName = productType === "credit" ? "credits.apply" : "credit-cards.apply"

    post(window.route(routeName), {
      onSuccess: () => {
        router.visit(window.route("dashboard"))
      },
    })
  }

  return (
    <MainLayout auth={auth}>
      <Head title="Оформление" />

      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              {productType === "credit" ? "Кредиты на любые цели" : "Лучшая кредитная карта"}
            </h1>
          </div>

          {/* Product Type Toggle */}
          <div className="flex gap-4 mb-12">
            <button
              onClick={() => handleSwitchProduct("credit")}
              className={`px-8 py-3 rounded-full font-medium transition-all ${
                productType === "credit" ? "bg-lime-400 text-black" : "bg-neutral-800 text-white hover:bg-neutral-700"
              }`}
            >
              Кредит
            </button>
            <button
              onClick={() => handleSwitchProduct("credit_card")}
              className={`px-8 py-3 rounded-full font-medium transition-all ${
                productType === "credit_card"
                  ? "bg-lime-400 text-black"
                  : "bg-neutral-800 text-white hover:bg-neutral-700"
              }`}
            >
              Кредитная карта
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Side - Product Info */}
            <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800">
              {productType === "credit" ? (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Кредиты на любые цели</h2>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Получите кредит наличными на любые цели без справок о доходах и поручителей
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">Без залога до 5 000 000 рублей</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Используйте кредит сейчас, а платить начните в течение 2 месяцев
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Если карты нет, то вы сможете получить деньги в любом нашем банкомате или нашем офисе
                        </p>
                      </div>
                    </div>
                  </div>

                  {hasCredit && (
                    <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      <p className="text-yellow-500 text-sm">
                        У вас уже есть активный кредит. Вы можете оформить только один продукт.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Лучшая кредитная карта</h2>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Оформите кредитную карту с лимитом до 1 млн. рублей на любые траты
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">Не платите проценты до 120 дней по кредитной карте</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Мгновенное решение по заявке без поручителей и справок о доходах
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Снятие наличных без процентов до 100 000 рублей в месяц
                        </p>
                      </div>
                    </div>
                  </div>

                  {hasCreditCard && (
                    <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      <p className="text-yellow-500 text-sm">
                        У вас уже есть активная кредитная карта. Вы можете оформить только один продукт.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Side - Application Form */}
            <div className="space-y-6">
              <div className="bg-neutral-900 rounded-2xl p-8 border border-neutral-800">
                <h3 className="text-xl font-bold text-white mb-6">
                  {currentStep === 1
                    ? `Оформить ${productType === "credit" ? "кредит" : "карту"}`
                    : "Дополнительная информация"}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {currentStep === 1 ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">
                          {productType === "credit" ? "Желаемая сумма кредита (₽)" : "Желаемый кредитный лимит (₽)"}
                        </label>
                        <input
                          type="number"
                          value={data.amount}
                          onChange={(e) => setData("amount", e.target.value)}
                          min={amountLimits.min}
                          max={amountLimits.max}
                          step="1000"
                          className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400 transition-colors"
                          placeholder={`Например, ${amountLimits.min.toLocaleString("ru-RU")}`}
                        />
                        {errors.amount && <p className="mt-2 text-sm text-red-400">{errors.amount}</p>}
                        {stepError && <p className="mt-2 text-sm text-red-400">{stepError}</p>}
                        <p className="mt-2 text-xs text-neutral-400">
                          Допустимый диапазон: {amountLimits.label}. Администратор рассмотрит вашу заявку и определит
                          окончательную сумму, срок и тариф.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleNextStep}
                        disabled={!data.amount}
                        className="w-full py-4 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Далее
                      </button>
                    </>
                  ) : (
                    <>
                      {productType === "credit" && (
                        <div>
                          <label className="block text-sm font-medium text-neutral-300 mb-2">
                            Желаемый срок кредита (мес.)
                          </label>
                          <input
                            type="number"
                            min="3"
                            max="84"
                            value={data.requested_term_months}
                            onChange={(e) => setData("requested_term_months", e.target.value)}
                            className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400 transition-colors"
                            placeholder="Например, 24"
                            required
                          />
                          {errors.requested_term_months && (
                            <p className="mt-2 text-sm text-red-400">{errors.requested_term_months}</p>
                          )}
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">Тип занятости</label>
                        <select
                          value={data.employment_type}
                          onChange={(e) => setData("employment_type", e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400 transition-colors"
                        >
                          <option value="employed">Наемный работник</option>
                          <option value="self_employed">Самозанятый</option>
                          <option value="entrepreneur">Предприниматель</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">Компания/Организация</label>
                        <input
                          type="text"
                          value={data.company_name}
                          onChange={(e) => setData("company_name", e.target.value)}
                          required
                          className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400 transition-colors"
                          placeholder="Введите название компании"
                        />
                        {errors.company_name && <p className="mt-2 text-sm text-red-400">{errors.company_name}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">Ежемесячный доход (₽)</label>
                        <input
                          type="number"
                          value={data.monthly_income}
                          onChange={(e) => setData("monthly_income", e.target.value)}
                          min="0"
                          step="0.01"
                          required
                          className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-lime-400 transition-colors"
                          placeholder="Введите доход"
                        />
                        {errors.monthly_income && <p className="mt-2 text-sm text-red-400">{errors.monthly_income}</p>}
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="flex-1 py-4 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors"
                        >
                          Назад
                        </button>
                        <button
                          type="submit"
                          disabled={submitDisabled}
                          className="flex-1 py-4 bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {processing ? "Отправка заявки..." : "Подать заявку"}
                        </button>
                      </div>
                    </>
                  )}
                </form>
              </div>

              {/* Info Box */}
              <div className="bg-neutral-900 rounded-2xl p-6 border border-neutral-800">
                <h4 className="text-lg font-bold text-white mb-4">Как это работает?</h4>
                <p className="text-neutral-300 text-sm leading-relaxed mb-4">
                  1. Укажите желаемую сумму кредита или кредитный лимит
                  <br />
                  2. Заполните информацию о занятости и доходах
                  <br />
                  3. Администратор рассмотрит вашу заявку
                  <br />
                  4. Вы получите уведомление об одобрении или отказе
                </p>
                <p className="text-neutral-400 text-xs">
                  Окончательные условия (тариф, срок, сумма) определяются администратором на основе вашей заявки
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
