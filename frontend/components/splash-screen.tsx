import { Shield } from "lucide-react"

export function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="flex flex-col items-center space-y-6 animate-fade-in">
        <div className="relative">
          <Shield className="w-24 h-24 text-white animate-pulse" />
          <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">SafeGuard</h1>
          <p className="text-blue-100 text-lg">Keamanan Komunitas</p>
        </div>
      </div>
      <div className="absolute bottom-8">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
        </div>
      </div>
    </div>
  )
}
