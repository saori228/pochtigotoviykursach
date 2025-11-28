import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout"
import { Head, Link } from "@inertiajs/react"

export default function AdminDashboard({ stats }) {
  return (
    <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Админ-панель</h2>}>
      <Head title="Админ-панель" />

      <div className="py-12">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href={window.route("dashboard")}
              className="inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700"
            >
              ← Вернуться на главную
            </Link>
          </div>

          {stats.pending_applications > 0 && (
            <div className="mb-6 rounded-xl border border-orange-300 bg-orange-50 px-6 py-4 text-sm text-orange-800">
              <p className="font-semibold">
                У вас {stats.pending_applications} заявок, ожидающих рассмотрения.
              </p>
              <p className="mt-1">
                Перейдите в{" "}
                <Link
                  href={window.route("admin.applications")}
                  className="font-semibold underline decoration-orange-400 decoration-dashed hover:text-orange-600"
                >
                  раздел заявок
                </Link>{" "}
                и обработайте их, чтобы уведомить клиентов.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
              <p className="text-gray-600">Всего пользователей</p>
              <p className="text-3xl font-bold text-blue-600">{stats.total_users}</p>
            </div>
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
              <p className="text-gray-600">Активных кредитов</p>
              <p className="text-3xl font-bold text-green-600">{stats.active_credits}</p>
            </div>
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
              <p className="text-gray-600">Ожидающих заявок</p>
              <p className="text-3xl font-bold text-orange-600">{stats.pending_applications}</p>
            </div>
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
              <p className="text-gray-600">Всего кредитов</p>
              <p className="text-3xl font-bold">{stats.total_credits}</p>
            </div>
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
              <p className="text-gray-600">Кредитных карт</p>
              <p className="text-3xl font-bold">{stats.total_credit_cards}</p>
            </div>
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
              <p className="text-gray-600">Операций</p>
              <p className="text-3xl font-bold">{stats.total_operations}</p>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Управление</h3>
            <div className="grid grid-cols-2 gap-4">
              <Link
                href={window.route("admin.users")}
                className="p-4 bg-blue-100 rounded text-blue-800 font-semibold hover:bg-blue-200"
              >
                Управление пользователями
              </Link>
              <Link
                href={window.route("admin.tariffs")}
                className="p-4 bg-green-100 rounded text-green-800 font-semibold hover:bg-green-200"
              >
                Управление тарифами
              </Link>
              <Link
                href={window.route("admin.applications")}
                className="p-4 bg-orange-100 rounded text-orange-800 font-semibold hover:bg-orange-200"
              >
                Заявки на кредиты/карты
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  )
}
