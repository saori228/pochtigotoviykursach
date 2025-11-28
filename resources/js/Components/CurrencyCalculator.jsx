"use client"

import { useState } from "react"

const currencies = [
  { code: "USD", name: "Доллар США", rate: 1, flag: "🇺🇸" },
  { code: "EUR", name: "Евро", rate: 0.92, flag: "🇪🇺" },
  { code: "GBP", name: "Фунт стерлингов", rate: 0.79, flag: "🇬🇧" },
  { code: "JPY", name: "Японская иена", rate: 149.5, flag: "🇯🇵" },
  { code: "CNY", name: "Китайский юань", rate: 7.24, flag: "🇨🇳" },
  { code: "INR", name: "Индийская рупия", rate: 83.12, flag: "🇮🇳" },
  { code: "RUB", name: "Российский рубль", rate: 92.5, flag: "🇷🇺" },
  { code: "BRL", name: "Бразильский реал", rate: 4.97, flag: "🇧🇷" },
  { code: "CAD", name: "Канадский доллар", rate: 1.36, flag: "🇨🇦" },
  { code: "AUD", name: "Австралийский доллар", rate: 1.53, flag: "🇦🇺" },
  { code: "CHF", name: "Швейцарский франк", rate: 0.88, flag: "🇨🇭" },
  { code: "KRW", name: "Южнокорейская вона", rate: 1320.5, flag: "🇰🇷" },
]

export default function CurrencyCalculator() {
  const [fromCurrency, setFromCurrency] = useState(currencies[0])
  const [toCurrency, setToCurrency] = useState(currencies[6])
  const [fromAmount, setFromAmount] = useState("5.0000")
  const [toAmount, setToAmount] = useState("12.00")

  const handleExchange = () => {
    const rate = toCurrency.rate / fromCurrency.rate
    const result = Number.parseFloat(fromAmount) * rate
    setToAmount(result.toFixed(2))
  }

  const handleFromAmountChange = (value) => {
    setFromAmount(value)
    if (value) {
      const rate = toCurrency.rate / fromCurrency.rate
      const result = Number.parseFloat(value) * rate
      setToAmount(result.toFixed(2))
    }
  }

  return (
    <div className="card">
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Ежемесячный доход</h3>
        <p className="text-3xl font-bold text-[#c4ff0d]">+ $500,00</p>
        <p className="text-sm text-gray-400 mt-1">Monthly Income</p>
      </div>

      <div className="space-y-4">
        {/* From Currency */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-2 flex-1">
              <span className="text-2xl">{fromCurrency.flag}</span>
              <select
                value={fromCurrency.code}
                onChange={(e) => {
                  const currency = currencies.find((c) => c.code === e.target.value)
                  setFromCurrency(currency)
                  handleFromAmountChange(fromAmount)
                }}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code} className="bg-gray-900">
                    {currency.code}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="number"
              value={fromAmount}
              onChange={(e) => handleFromAmountChange(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg w-32 text-right focus:outline-none focus:ring-2 focus:ring-[#c4ff0d]"
            />
          </div>
          <p className="text-xs text-gray-400 ml-10">{fromCurrency.name}</p>
        </div>

        {/* To Currency */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-2 flex-1">
              <span className="text-2xl">{toCurrency.flag}</span>
              <select
                value={toCurrency.code}
                onChange={(e) => {
                  const currency = currencies.find((c) => c.code === e.target.value)
                  setToCurrency(currency)
                  handleFromAmountChange(fromAmount)
                }}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code} className="bg-gray-900">
                    {currency.code}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="number"
              value={toAmount}
              readOnly
              className="bg-gray-800 text-white px-4 py-2 rounded-lg w-32 text-right focus:outline-none"
            />
          </div>
          <p className="text-xs text-gray-400 ml-10">{toCurrency.name}</p>
        </div>

        <button onClick={handleExchange} className="w-full btn-primary mt-4">
          Обмен
        </button>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-800">
        <p className="text-xs text-gray-400 text-center">Поддерживаемая валюта</p>
        <div className="flex justify-center gap-2 mt-3 flex-wrap">
          {currencies.slice(0, 6).map((currency) => (
            <span key={currency.code} className="text-lg">
              {currency.flag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
