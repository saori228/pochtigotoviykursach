"use client"

import ApplicationLogo from "@/Components/ApplicationLogo"
import { Head, Link, useForm } from "@inertiajs/react"

export default function Register() {
  const { data, setData, post, processing, errors } = useForm({
    first_name: "",
    last_name: "",
    patronymic: "",
    phone: "",
    email: "",
    passport_data: "",
    birth_date: "",
    inn: "",
    password: "",
    password_confirmation: "",
  })

  const submit = (e) => {
    e.preventDefault()
    post("register")
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <Head title="Регистрация" />

      {/* Logo */}
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-3">
        <ApplicationLogo className="w-12 h-12" />
        <span className="text-xl font-bold">MFO</span>
      </Link>

      {/* Registration Form */}
      <div className="w-full max-w-md">
        <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800">
          <h1 className="text-2xl font-bold text-center mb-8">Регистрация</h1>

          <form onSubmit={submit} className="space-y-4">
            {/* First Name */}
            <div>
              <input
                type="text"
                placeholder="Имя"
                value={data.first_name}
                onChange={(e) => setData("first_name", e.target.value)}
                className="input-field"
                required
              />
              {errors.first_name && <p className="text-red-500 text-sm mt-1">{errors.first_name}</p>}
            </div>

            {/* Last Name */}
            <div>
              <input
                type="text"
                placeholder="Фамилия"
                value={data.last_name}
                onChange={(e) => setData("last_name", e.target.value)}
                className="input-field"
                required
              />
              {errors.last_name && <p className="text-red-500 text-sm mt-1">{errors.last_name}</p>}
            </div>

            {/* Patronymic */}
            <div>
              <input
                type="text"
                placeholder="Отчество"
                value={data.patronymic}
                onChange={(e) => setData("patronymic", e.target.value)}
                className="input-field"
              />
              {errors.patronymic && <p className="text-red-500 text-sm mt-1">{errors.patronymic}</p>}
            </div>

            {/* Phone */}
            <div>
              <input
                type="tel"
                placeholder="Номер телефона"
                value={data.phone}
                onChange={(e) => setData("phone", e.target.value)}
                className="input-field"
                required
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              <p className="text-xs text-gray-500 mt-1">Формат: +7XXXXXXXXXX</p>
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="email"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                className="input-field"
                required
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Passport Data */}
            <div>
              <input
                type="text"
                placeholder="Паспортные данные"
                value={data.passport_data}
                onChange={(e) => setData("passport_data", e.target.value)}
                className="input-field"
                required
              />
              {errors.passport_data && <p className="text-red-500 text-sm mt-1">{errors.passport_data}</p>}
              <p className="text-xs text-gray-500 mt-1">Формат: XXXX XXXXXX</p>
            </div>

            {/* Birth Date */}
            <div>
              <input
                type="date"
                placeholder="Дата рождения"
                value={data.birth_date}
                onChange={(e) => setData("birth_date", e.target.value)}
                className="input-field"
                required
              />
              {errors.birth_date && <p className="text-red-500 text-sm mt-1">{errors.birth_date}</p>}
            </div>

            {/* INN */}
            <div>
              <input
                type="text"
                placeholder="ИНН (необязательно)"
                value={data.inn}
                onChange={(e) => setData("inn", e.target.value)}
                className="input-field"
              />
              {errors.inn && <p className="text-red-500 text-sm mt-1">{errors.inn}</p>}
              <p className="text-xs text-gray-500 mt-1">12 цифр</p>
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                placeholder="Пароль"
                value={data.password}
                onChange={(e) => setData("password", e.target.value)}
                className="input-field"
                required
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              <p className="text-xs text-gray-500 mt-1">Минимум 8 символов</p>
            </div>

            {/* Password Confirmation */}
            <div>
              <input
                type="password"
                placeholder="Подтвердите пароль"
                value={data.password_confirmation}
                onChange={(e) => setData("password_confirmation", e.target.value)}
                className="input-field"
                required
              />
              {errors.password_confirmation && (
                <p className="text-red-500 text-sm mt-1">{errors.password_confirmation}</p>
              )}
            </div>

            {/* Submit Button */}
            <button type="submit" disabled={processing} className="btn-primary w-full">
              {processing ? "Регистрация..." : "Зарегистрироваться"}
            </button>

            {/* Login Link */}
            <div className="text-center">
              <Link href="/login" className="text-gray-400 hover:text-white text-sm transition-colors">
                Уже зарегистрирован
              </Link>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#"
            className="w-10 h-10 bg-[#c4ff0d] rounded-full flex items-center justify-center hover:bg-[#a8d90b] transition-colors"
          >
            <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a
            href="#"
            className="w-10 h-10 bg-[#c4ff0d] rounded-full flex items-center justify-center hover:bg-[#a8d90b] transition-colors"
          >
            <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>
          <a
            href="#"
            className="w-10 h-10 bg-[#c4ff0d] rounded-full flex items-center justify-center hover:bg-[#a8d90b] transition-colors"
          >
            <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          <p>MFO Все права защищены</p>
          <div className="flex justify-center gap-6 mt-2">
            <a href="#" className="hover:text-white transition-colors">
              политика конфиденциальности
            </a>
            <a href="#" className="hover:text-white transition-colors">
              условия обслуживания
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
