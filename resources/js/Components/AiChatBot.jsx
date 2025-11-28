"use client"

import { useState, useEffect, useRef } from "react"
import axios from "axios"

export default function AiChatBot({ auth }) {
  const [sessions, setSessions] = useState([])
  const [currentSession, setCurrentSession] = useState(null)
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState("")
  const [strategy, setStrategy] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    if (auth?.user) {
      loadSessions()
    }
  }, [auth])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadSessions = async () => {
    try {
      const response = await axios.get("/ai-chat/sessions")
      setSessions(response.data)
    } catch (error) {
      console.error("Error loading sessions:", error)
    }
  }

  const createNewSession = async () => {
    try {
      const response = await axios.post("/ai-chat/session")
      setCurrentSession(response.data.session_id)
      setMessages([])
    } catch (error) {
      console.error("Error creating session:", error)
    }
  }

  const loadSession = async (sessionId) => {
    try {
      const response = await axios.get(`/ai-chat/sessions/${sessionId}`)
      setCurrentSession(sessionId)
      setMessages(response.data.messages)
    } catch (error) {
      console.error("Error loading session:", error)
    }
  }

  const sendMessage = async () => {
    if (!inputMessage.trim() || !auth?.user) {
      if (!auth?.user) {
        window.location.href = "/login"
      }
      return
    }

    if (!currentSession) {
      await createNewSession()
    }

    const userMessage = inputMessage
    setInputMessage("")
    setIsLoading(true)

    // Add user message to UI immediately
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])

    try {
      const response = await axios.post("/ai-chat/message", {
        session_id: currentSession,
        message: userMessage,
        strategy: strategy,
      })

      setMessages((prev) => [...prev, { role: "assistant", content: response.data.response }])
      loadSessions() // Refresh sessions list
    } catch (error) {
      console.error("Error sending message:", error)
      let errorMessage = "Извините, произошла ошибка. Пожалуйста, попробуйте снова."
      
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message
      } else if (error.message) {
        errorMessage = error.message
      }
      
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: errorMessage,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const deleteSession = async (sessionId) => {
    if (!confirm("Вы уверены, что хотите удалить этот чат?")) {
      return
    }

    try {
      await axios.delete(`/ai-chat/sessions/${sessionId}`)
      if (currentSession === sessionId) {
        setCurrentSession(null)
        setMessages([])
      }
      loadSessions()
    } catch (error) {
      console.error("Error deleting session:", error)
      alert("Ошибка при удалении чата")
    }
  }

  if (!auth?.user) {
    return (
      <div className="card text-center py-12">
        <h3 className="text-xl font-semibold mb-4">AI Консультант по инвестициям</h3>
        <p className="text-gray-400 mb-6">Войдите, чтобы получить персональные рекомендации</p>
        <button onClick={() => (window.location.href = "/login")} className="btn-primary">
          Войти
        </button>
      </div>
    )
  }

  return (
    <div className="card h-[600px] flex flex-col">
      <div className="flex gap-4 h-full">
        {/* Sessions Sidebar */}
        <div className="w-64 border-r border-gray-800 pr-4 flex flex-col">
          <button onClick={createNewSession} className="btn-primary mb-4 text-sm">
            Новый чат
          </button>
          <div className="flex-1 overflow-y-auto space-y-2">
            <h4 className="text-xs text-gray-400 mb-2">Предыдущие запросы</h4>
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center gap-2">
                <button
                  onClick={() => loadSession(session.id)}
                  className={`flex-1 text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    currentSession === session.id
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  {session.title || "Новый чат"}
                </button>
                <button
                  onClick={() => deleteSession(session.id)}
                  className="px-2 py-2 text-gray-400 hover:text-red-500 hover:bg-gray-800 rounded"
                  title="Удалить чат"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Напишите ваш вопрос об инвестициях...</h3>

          {/* Strategy Buttons */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setStrategy(strategy === "careful" ? null : "careful")}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                strategy === "careful" ? "bg-[#c4ff0d] text-black" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              Грамотный инвестор
            </button>
            <button
              onClick={() => setStrategy(strategy === "fast" ? null : "fast")}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                strategy === "fast" ? "bg-[#c4ff0d] text-black" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              Быстрые инвестиции
            </button>
            <button
              onClick={() => setStrategy(strategy === "long_term" ? null : "long_term")}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                strategy === "long_term" ? "bg-[#c4ff0d] text-black" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              Прибыль будущего
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                    message.role === "user" ? "bg-[#c4ff0d] text-black" : "bg-gray-800 text-white"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 px-4 py-3 rounded-2xl">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Задайте вопрос об инвестициях..."
              className="input-field flex-1"
              disabled={isLoading}
            />
            <button onClick={sendMessage} disabled={isLoading || !inputMessage.trim()} className="btn-primary px-6">
              Отправить
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-2 text-center">Не является инвестиционной рекомендацией</p>
        </div>
      </div>
    </div>
  )
}
