"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Send, Bot, User, Loader2 } from "lucide-react"

interface Message {
  id: string
  sender: "user" | "bot"
  text: string
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "Halo! Saya Locus Bot, konsultan keamanan pribadi Anda. Ada yang bisa saya bantu?",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(scrollToBottom, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const newMessage: Message = { id: Date.now().toString(), sender: "user", text: input }
    setMessages((prev) => [...prev, newMessage])
    setInput("")
    setIsLoading(true)

    // Simulate API call to chatbot
    setTimeout(() => {
      const botResponse = generateBotResponse(input)
      setMessages((prev) => [...prev, { id: Date.now().toString() + "-bot", sender: "bot", text: botResponse }])
      setIsLoading(false)
    }, 1500)
  }

  const generateBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase()

    if (lowerInput.includes("rute") || lowerInput.includes("jalan")) {
      return "Untuk saran rute terbaik, silakan gunakan fitur 'Cek Rute Aman' di dashboard utama. Anda bisa memasukkan lokasi awal dan tujuan untuk mendapatkan analisis keamanan rute."
    }
    if (lowerInput.includes("keamanan") || lowerInput.includes("aman")) {
      return "Keamanan adalah prioritas kami. Locus menyediakan peta real-time, laporan komunitas, dan analisis data untuk membantu Anda tetap aman. Apakah ada area spesifik yang ingin Anda tanyakan?"
    }
    if (lowerInput.includes("lapor") || lowerInput.includes("insiden")) {
      return "Anda bisa melaporkan insiden dengan menekan tombol 'Buat Laporan' di halaman Peta. Pilih jenis insiden dan masukkan detailnya."
    }
    if (lowerInput.includes("modus kejahatan")) {
      return "Modus kejahatan seringkali berubah. Beberapa yang umum adalah jambret di area sepi, penipuan online, atau pencurian kendaraan. Selalu waspada dan laporkan jika Anda melihat hal mencurigakan."
    }
    if (lowerInput.includes("halo") || lowerInput.includes("hai") || lowerInput.includes("hi")) {
      return "Halo! Ada yang bisa saya bantu terkait keamanan atau fitur Locus?"
    }
    if (lowerInput.includes("terima kasih") || lowerInput.includes("makasih")) {
      return "Sama-sama! Senang bisa membantu."
    }
    return "Maaf, saya belum memahami pertanyaan Anda. Bisakah Anda merumuskan ulang atau bertanya tentang rute, laporan, atau keamanan umum?"
  }

  return (
    <div className="h-full flex flex-col">
      <h1 className="text-3xl font-bold text-locus-text-primary mb-6">Locus Chatbot</h1>

      <Card className="flex-1 flex flex-col bg-white shadow-md border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Bot className="w-5 h-5 mr-2 text-locus-blue" />
            Konsultan Keamanan Locus Bot
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-4 overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4 p-2 pr-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "bot" && (
                  <div className="w-8 h-8 rounded-full bg-locus-blue flex items-center justify-center mr-3 shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[70%] p-3 rounded-lg ${
                    msg.sender === "user"
                      ? "bg-locus-blue text-white rounded-br-none"
                      : "bg-gray-100 text-locus-text-primary rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center ml-3 shrink-0">
                    <User className="w-4 h-4 text-locus-text-secondary" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start justify-start">
                <div className="w-8 h-8 rounded-full bg-locus-blue flex items-center justify-center mr-3 shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="max-w-[70%] p-3 rounded-lg bg-gray-100 text-locus-text-primary rounded-bl-none">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="mt-4 flex space-x-2">
            <Input
              placeholder="Ketik pesan Anda..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter" && !isLoading) {
                  handleSendMessage()
                }
              }}
              className="flex-1 border-gray-300 focus:border-locus-blue focus:ring-locus-blue"
              disabled={isLoading}
            />
            <Button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className="bg-locus-blue hover:bg-locus-blue/90"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
