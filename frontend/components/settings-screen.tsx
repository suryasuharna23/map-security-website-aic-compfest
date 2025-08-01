"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Bell, Moon, Shield, LogOut, User } from "lucide-react"

interface SettingsScreenProps {
  onLogout: () => void
}

export function SettingsScreen({ onLogout }: SettingsScreenProps) {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [locationSharing, setLocationSharing] = useState(true)
  const [notificationRadius, setNotificationRadius] = useState([3])

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b p-4 z-10">
        <h1 className="text-xl font-bold">Pengaturan</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Notifikasi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Notifikasi Push</div>
                <div className="text-sm text-gray-600">Terima notifikasi insiden baru</div>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>

            <div className="space-y-3">
              <div className="font-medium">Radius Notifikasi</div>
              <div className="px-2">
                <Slider
                  value={notificationRadius}
                  onValueChange={setNotificationRadius}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-1">
                  <span>1 km</span>
                  <span>{notificationRadius[0]} km</span>
                  <span>10 km</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Privasi & Keamanan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Berbagi Lokasi</div>
                <div className="text-sm text-gray-600">Izinkan aplikasi mengakses lokasi</div>
              </div>
              <Switch checked={locationSharing} onCheckedChange={setLocationSharing} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Profil Anonim</div>
                <div className="text-sm text-gray-600">Sembunyikan identitas saat melaporkan</div>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Display Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Moon className="w-5 h-5 mr-2" />
              Tampilan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Mode Gelap</div>
                <div className="text-sm text-gray-600">Aktifkan tema gelap untuk penggunaan malam</div>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <User className="w-5 h-5 mr-2" />
              Akun
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start bg-transparent">
              Edit Profil
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              Ubah Password
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              Kontak Darurat
            </Button>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card>
          <CardContent className="p-4">
            <Button
              variant="destructive"
              className="w-full flex items-center justify-center space-x-2"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
