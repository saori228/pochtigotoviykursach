"use client"

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout"
import { Head, Link, router, useForm } from "@inertiajs/react"
import { useState } from "react"

export default function AdminUsers({ users, search }) {
  const [searchQuery, setSearchQuery] = useState(search || "")
  const [editingUser, setEditingUser] = useState(null)
  const formatPaginationLabel = (label) => {
    if (!label) {
      return ""
    }
    return label
      .replace("&laquo; Previous", "&laquo; Предыдущая")
      .replace("Previous", "Предыдущая")
      .replace("Next &raquo;", "Следующая &raquo;")
      .replace("Next", "Следующая")
  }

  const {
    data: formData,
    setData: setFormData,
    put,
    processing,
    reset,
    errors,
  } = useForm({
    name: "",
    first_name: "",
    last_name: "",
    patronymic: "",
    email: "",
    phone: "",
    passport_data: "",
    birth_date: "",
    inn: "",
  })

  const handleDelete = (userId) => {
    if (confirm("Вы уверены, что хотите удалить этого пользователя?")) {
      router.delete(window.route("admin.users.delete", userId))
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    router.get(window.route("admin.users"), { search: searchQuery }, { preserveState: true })
  }

  const openEditModal = (user) => {
    setEditingUser(user)
    setFormData({
      name: user.name || "",
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      patronymic: user.patronymic || "",
      email: user.email || "",
      phone: user.phone || "",
      passport_data: user.passport_data || "",
      birth_date: user.birth_date || "",
      inn: user.inn || "",
    })
  }

  const closeEditModal = () => {
    setEditingUser(null)
    reset()
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editingUser) {
      return
    }

    put(window.route("admin.users.update", editingUser.id), {
      preserveScroll: true,
      onSuccess: () => closeEditModal(),
    })
  }

  return (
    <>
      <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Управление пользователями</h2>}>
        <Head title="Управление пользователями" />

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
                  placeholder="Поиск по имени, email, телефону..."
                  className="px-4 py-2 border border-gray-300 rounded-md"
                />
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                  Поиск
                </button>
              </form>
            </div>

            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border px-4 py-2">ID</th>
                      <th className="border px-4 py-2">Имя</th>
                      <th className="border px-4 py-2">Email</th>
                      <th className="border px-4 py-2">Телефон</th>
                      <th className="border px-4 py-2">Кредитов</th>
                      <th className="border px-4 py-2">Карт</th>
                      <th className="border px-4 py-2">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.data.map((user) => (
                      <tr key={user.id}>
                        <td className="border px-4 py-2">{user.id}</td>
                        <td className="border px-4 py-2">{user.name}</td>
                        <td className="border px-4 py-2">{user.email}</td>
                        <td className="border px-4 py-2">{user.phone}</td>
                        <td className="border px-4 py-2">{user.credits.length}</td>
                        <td className="border px-4 py-2">{user.credit_card ? "1" : "0"}</td>
                        <td className="border px-4 py-2 space-x-2">
                          <button
                            onClick={() => openEditModal(user)}
                            className="bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
                          >
                            Изменить
                          </button>
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                          >
                            Удалить
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              {users.links.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.url || "#"}
                  className={`px-3 py-2 border rounded ${
                    link.active ? "bg-blue-500 text-white" : "bg-white text-blue-500"
                  }`}
                dangerouslySetInnerHTML={{ __html: formatPaginationLabel(link.label) }}
                />
              ))}
            </div>
          </div>
        </div>
      </AuthenticatedLayout>

      {editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Редактировать пользователя</h3>
              <button
                type="button"
                onClick={closeEditModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleUpdate} className="px-6 py-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Фамилия</label>
                  <input
                    type="text"
                    value={formData.last_name}
                    onChange={(e) => setFormData("last_name", e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                  {errors.last_name && <p className="text-sm text-red-500 mt-1">{errors.last_name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
                  <input
                    type="text"
                    value={formData.first_name}
                    onChange={(e) => setFormData("first_name", e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                  {errors.first_name && <p className="text-sm text-red-500 mt-1">{errors.first_name}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Отчество</label>
                <input
                  type="text"
                  value={formData.patronymic}
                  onChange={(e) => setFormData("patronymic", e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
                {errors.patronymic && <p className="text-sm text-red-500 mt-1">{errors.patronymic}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData("email", e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  required
                />
                {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData("phone", e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  required
                />
                {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Паспортные данные</label>
                <input
                  type="text"
                  value={formData.passport_data}
                  onChange={(e) => setFormData("passport_data", e.target.value)}
                  placeholder="XXXX XXXXXX"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  required
                />
                {errors.passport_data && <p className="text-sm text-red-500 mt-1">{errors.passport_data}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Дата рождения</label>
                  <input
                    type="date"
                    value={formData.birth_date || ""}
                    onChange={(e) => setFormData("birth_date", e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                  {errors.birth_date && <p className="text-sm text-red-500 mt-1">{errors.birth_date}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ИНН</label>
                  <input
                    type="text"
                    value={formData.inn}
                    onChange={(e) => setFormData("inn", e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                  {errors.inn && <p className="text-sm text-red-500 mt-1">{errors.inn}</p>}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={processing}
                  className="flex-1 inline-flex items-center justify-center bg-blue-600 text-white font-medium py-2.5 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-60"
                >
                  Сохранить
                </button>
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="flex-1 inline-flex items-center justify-center bg-gray-200 text-gray-700 font-medium py-2.5 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
