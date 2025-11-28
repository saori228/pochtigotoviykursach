"use client"

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout"
import { Head, router, Link } from "@inertiajs/react"
import { useMemo, useState } from "react"

export default function AdminTariffs({ tariffs }) {
  const [isCreating, setIsCreating] = useState(false)
  const [editingTariff, setEditingTariff] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    type: "credit",
    interest_rate: "",
    grace_period_days: "",
    description: "",
  })

  const resetForm = () => {
    setFormData({
      name: "",
      type: "credit",
      interest_rate: "",
      grace_period_days: "",
      description: "",
    })
    setEditingTariff(null)
    setIsCreating(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const currentType = editingTariff ? editingTariff.type : formData.type
    const payload = {
      name: formData.name,
      type: currentType,
      interest_rate: formData.interest_rate,
      description: formData.description,
    }

    if (currentType === "credit_card") {
      payload.grace_period_days = formData.grace_period_days || 0
    }

    if (editingTariff) {
      router.put(window.route("admin.tariffs.update", editingTariff.id), payload, {
        preserveScroll: true,
        onSuccess: resetForm,
      })
    } else {
      router.post(window.route("admin.tariffs.create"), payload, {
        preserveScroll: true,
        onSuccess: resetForm,
      })
    }
  }

  const handleEdit = (tariff) => {
    setEditingTariff(tariff)
    setFormData({
      name: tariff.name,
      type: tariff.type,
      interest_rate: tariff.interest_rate,
      grace_period_days: tariff.grace_period_days || "",
      description: tariff.description || "",
    })
    setIsCreating(true)
  }

  const handleDelete = (tariffId) => {
    if (confirm("Вы уверены, что хотите удалить этот тариф?")) {
      router.delete(window.route("admin.tariffs.delete", tariffId))
    }
  }

  const tariffsList = useMemo(() => {
    if (!tariffs) {
      return []
    }
    if (Array.isArray(tariffs)) {
      return tariffs
    }
    if (Array.isArray(tariffs.data)) {
      return tariffs.data
    }
    return []
  }, [tariffs])

  const currentType = editingTariff ? editingTariff.type : formData.type
  const isCreditType = currentType === "credit"

  const formatCurrency = (value) => {
    if (value === null || value === undefined) {
      return "-"
    }
    const numeric = Number(value)
    if (Number.isNaN(numeric)) {
      return value
    }
    return numeric.toLocaleString("ru-RU")
  }

  return (
    <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Управление тарифами</h2>}>
      <Head title="Управление тарифами" />

      <div className="py-12">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-4 flex gap-2">
            <Link
              href={window.route("admin.dashboard")}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              ← Назад в админку
            </Link>
            <Link
              href={window.route("dashboard")}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Личный кабинет
            </Link>
          </div>

          {isCreating && (
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">{editingTariff ? "Редактировать тариф" : "Создать новый тариф"}</h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Название</label>
                  <input
                    type="text"
                    placeholder="Название"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border px-3 py-2 rounded w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Тип</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="border px-3 py-2 rounded w-full"
                    disabled={editingTariff}
                  >
                    <option value="credit">Кредит</option>
                    <option value="credit_card">Кредитная карта</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Процентная ставка (%)</label>
                  <input
                    type="number"
                    placeholder="Процентная ставка"
                    step="0.01"
                    value={formData.interest_rate}
                    onChange={(e) => setFormData({ ...formData, interest_rate: e.target.value })}
                    className="border px-3 py-2 rounded w-full"
                    required
                  />
                </div>
                {!isCreditType && (
                  <div>
                    <label className="block text-sm font-medium mb-1">Льготный период (дни)</label>
                    <input
                      type="number"
                      placeholder="Количество дней"
                      value={formData.grace_period_days}
                      onChange={(e) => setFormData({ ...formData, grace_period_days: e.target.value })}
                      className="border px-3 py-2 rounded w-full"
                      min={0}
                      max={365}
                      required
                    />
                  </div>
                )}
                <div className="col-span-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                  {isCreditType ? (
                    <>
                      Для кредитов минимальная сумма фиксирована на 50 000 ₽, максимальная — 5 000 000 ₽, срок всегда 84
                      месяца. Эти параметры выставляются автоматически.
                    </>
                  ) : (
                    <>
                      Для кредитных карт лимит всегда в диапазоне 14 000 — 1 000 000 ₽, а ограничения по сроку не
                      применяются. Укажите только процентную ставку и льготный период.
                    </>
                  )}
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Описание (необязательно)</label>
                  <textarea
                    placeholder="Описание"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="border px-3 py-2 rounded w-full"
                    rows={3}
                  />
                </div>
                <div className="col-span-2 flex gap-3">
                  <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    {editingTariff ? "Сохранить" : "Создать"}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                  >
                    Отмена
                  </button>
                </div>
              </form>
            </div>
          )}

          {!isCreating && (
            <button
              onClick={() => setIsCreating(true)}
              className="mb-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Создать тариф
            </button>
          )}

          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
            <div className="overflow-x-auto">
              {tariffs ? (
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border px-4 py-2">ID</th>
                      <th className="border px-4 py-2">Название</th>
                      <th className="border px-4 py-2">Процентная ставка</th>
                      <th className="border px-4 py-2">Льготный период</th>
                      <th className="border px-4 py-2">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tariffsList.length > 0 ? (
                      tariffsList.map((tariff) => (
                        <tr key={tariff.id}>
                          <td className="border px-4 py-2">{tariff.id}</td>
                          <td className="border px-4 py-2">{tariff.name}</td>
                          <td className="border px-4 py-2">{tariff.interest_rate}%</td>
                          <td className="border px-4 py-2">
                            {tariff.type === "credit" ? "—" : `${tariff.grace_period_days ?? 0} дней`}
                          </td>
                          <td className="border px-4 py-2 space-x-2">
                            <button
                              onClick={() => handleEdit(tariff)}
                              className="bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
                            >
                              Изменить
                            </button>
                            <button
                              onClick={() => handleDelete(tariff.id)}
                              className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                            >
                              Удалить
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="border px-4 py-8 text-center text-gray-500">
                          Тарифов пока нет
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              ) : (
                <div className="px-6 py-10 text-center text-gray-500">
                  Не удалось загрузить список тарифов. Попробуйте обновить страницу или проверьте настройки сервера.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  )
}
