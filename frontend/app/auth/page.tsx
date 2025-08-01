"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Phone, Mail, User, Lock } from "lucide-react"
export default function AuthPage() {
  const searchParams = useSearchParams()
  const initialTab = searchParams.get("tab") === "register" ? "register" : "login"
  const [activeTab, setActiveTab] = useState(initialTab)

  const [isLoading, setIsLoading] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")

  useEffect(() => {
    setActiveTab(initialTab)
  }, [initialTab])

  const handleAuthSuccess = (user: any) => {
    // In a real app, you'd store user session (e.g., via NextAuth.js, JWT)
    // For this demo, we'll just redirect to dashboard
    console.log("Auth successful:", user)
    window.location.href = "/dashboard" // Redirect to dashboard
  }

  const handleLogin = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      handleAuthSuccess({ id: "1", name: "Pengguna Locus", phone: phoneNumber || "N/A", email: email || "N/A" })
      setIsLoading(false)
    }, 1500)
  }

  const handleRegister = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      handleAuthSuccess({ id: "2", name: name, phone: phoneNumber, email: email })
      setIsLoading(false)
    }, 1500)
  }

  const handleSocialAuth = (provider: string) => {
    setIsLoading(true)
    setTimeout(() => {
      handleAuthSuccess({ id: "3", name: `Pengguna ${provider}`, email: `user@${provider}.com` })
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-locus-background">
      {/* Main content area, will push footer down */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Section: Illustration & Text */}
        <div className="hidden lg:flex lg:w-1/2 bg-locus-blue flex-col items-center justify-center p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-locus-blue to-blue-800 opacity-90" />
          <div className="relative z-10 text-center">
            <Shield className="w-24 h-24 mx-auto mb-6 text-white" />
            <h1 className="text-4xl font-bold mb-4">Selamat Datang di Locus</h1>
            <p className="text-lg max-w-md mx-auto">
              Platform keamanan komunitas Anda. Pantau, laporkan, dan lindungi kota bersama kami.
            </p>
            <img
              src="/placeholder.svg?height=300&width=400"
              alt="Security Illustration"
              className="mt-12 mx-auto w-full max-w-sm"
            />
          </div>
        </div>

        {/* Right Section: Login/Register Form */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <Card className="w-full max-w-md bg-white shadow-lg border border-gray-200">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-locus-text-primary">
                {activeTab === "login" ? "Masuk ke Akun Anda" : "Daftar Akun Baru"}
              </CardTitle>
              <p className="text-locus-text-secondary mt-2">
                {activeTab === "login" ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
                <Button
                  variant="link"
                  onClick={() => setActiveTab(activeTab === "login" ? "register" : "login")}
                  className="p-0 h-auto text-locus-blue hover:text-locus-blue/80"
                >
                  {activeTab === "login" ? "Daftar Sekarang" : "Masuk di sini"}
                </Button>
              </p>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                  <TabsTrigger
                    value="login"
                    className="data-[state=active]:bg-locus-blue data-[state=active]:text-white"
                  >
                    Masuk
                  </TabsTrigger>
                  <TabsTrigger
                    value="register"
                    className="data-[state=active]:bg-locus-blue data-[state=active]:text-white"
                  >
                    Daftar
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="space-y-6 mt-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="login-phone" className="text-sm font-medium text-locus-text-primary">
                        Nomor Telepon / Email
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-locus-text-secondary" />
                        <Input
                          id="login-phone"
                          type="text"
                          placeholder="Nomor Telepon atau Email"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="pl-10 border-gray-300 focus:border-locus-blue focus:ring-locus-blue"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="login-password" className="text-sm font-medium text-locus-text-primary">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-locus-text-secondary" />
                        <Input
                          id="login-password"
                          type="password"
                          placeholder="Password Anda"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 border-gray-300 focus:border-locus-blue focus:ring-locus-blue"
                        />
                      </div>
                    </div>
                    <Button
                      onClick={handleLogin}
                      className="w-full bg-locus-blue hover:bg-locus-blue/90 text-white py-2 rounded-md font-semibold"
                      disabled={isLoading}
                    >
                      {isLoading ? "Memproses..." : "Masuk"}
                    </Button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-locus-text-secondary">Atau</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full bg-white border-gray-300 text-locus-text-primary hover:bg-gray-50"
                    onClick={() => handleSocialAuth("Google")}
                    disabled={isLoading}
                  >
                    Masuk dengan Google
                  </Button>
                </TabsContent>

                <TabsContent value="register" className="space-y-6 mt-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="register-name" className="text-sm font-medium text-locus-text-primary">
                        Nama Lengkap
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-locus-text-secondary" />
                        <Input
                          id="register-name"
                          type="text"
                          placeholder="Nama Lengkap Anda"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="pl-10 border-gray-300 focus:border-locus-blue focus:ring-locus-blue"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="register-phone" className="text-sm font-medium text-locus-text-primary">
                        Nomor Telepon
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-locus-text-secondary" />
                        <Input
                          id="register-phone"
                          type="tel"
                          placeholder="+62 812-3456-7890"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="pl-10 border-gray-300 focus:border-locus-blue focus:ring-locus-blue"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="register-email" className="text-sm font-medium text-locus-text-primary">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-locus-text-secondary" />
                        <Input
                          id="register-email"
                          type="email"
                          placeholder="email@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 border-gray-300 focus:border-locus-blue focus:ring-locus-blue"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="register-password" className="text-sm font-medium text-locus-text-primary">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-locus-text-secondary" />
                        <Input
                          id="register-password"
                          type="password"
                          placeholder="Buat Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 border-gray-300 focus:border-locus-blue focus:ring-locus-blue"
                        />
                      </div>
                    </div>
                    <Button
                      onClick={handleRegister}
                      className="w-full bg-locus-blue hover:bg-locus-blue/90 text-white py-2 rounded-md font-semibold"
                      disabled={isLoading || !name || !phoneNumber || !email || !password}
                    >
                      {isLoading ? "Mendaftar..." : "Daftar Sekarang"}
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
