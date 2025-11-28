import MainLayout from "@/Layouts/MainLayout"
import CurrencyCalculator from "@/Components/CurrencyCalculator"
import AiChatBot from "@/Components/AiChatBot"
import { Head, Link } from "@inertiajs/react"

export default function Home({ auth }) {
  return (
    <MainLayout auth={auth}>
      <Head title="Главная" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-gray-900 px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-[#c4ff0d] rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-300">Не требуется ООО, Не требуется кредитная история</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Добро пожаловать в нашу финансовую организацию, мы расширяем ваш финансовые возможности
            </h1>

            <p className="text-gray-400 text-lg mb-8">
              Задача MFO заключается в предоставлении финансовых решений, которые позволяют частным лицам и
              предпринимателям достигать своих целей. Мы стремимся предоставлять персонализированные и инновационные
              услуги, ориентированные на потребности наших клиентов.
            </p>

            <Link href="/register" className="btn-primary inline-block">
              Открыть свой личный кабинет
            </Link>
          </div>

          {/* Right Content - Currency Calculator */}
          <div>
            <CurrencyCalculator />
          </div>
        </div>
      </section>

      {/* AI ChatBot Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <AiChatBot auth={auth} />
      </section>
    </MainLayout>
  )
}
