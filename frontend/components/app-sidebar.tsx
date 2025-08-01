"use client"
import Link from "next/link"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar"
import { MapPin, FileText, Route, BarChart, Bot, Shield, LogOut, Settings, User, PhoneCall, Plus } from "lucide-react" // Added PhoneCall, Plus
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button" // Added Button import

interface AppSidebarProps {
  activeSection: string
  onNavigate: (section: string) => void
  onLogout: () => void
  user: { name: string; email: string }
}

export function AppSidebar({ activeSection, onNavigate, onLogout, user }: AppSidebarProps) {
  const { state } = useSidebar()

  const navItems = [
    { id: "map", label: "Peta", icon: MapPin },
    { id: "report", label: "Buat Laporan", icon: Plus, isLink: true, href: "/dashboard/report" }, // New item for report page
    { id: "route", label: "Cek Rute Aman", icon: Route },
    { id: "timeline", label: "Linimasa Laporan", icon: FileText },
    { id: "analytics", label: "Analitik & Wawasan", icon: BarChart },
    { id: "chatbot", label: "Locus Chatbot", icon: Bot },
  ]

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex items-center space-x-2 p-2 text-locus-text-primary hover:text-locus-blue transition-colors"
        >
          <Shield className="w-7 h-7 text-locus-blue" />
          {/* Menggunakan group-data-[collapsible=icon]:hidden untuk menyembunyikan teks saat collapsed */}
          <span className="text-2xl font-bold group-data-[collapsible=icon]:hidden">Locus</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {/* Menggunakan group-data-[collapsible=icon]:hidden untuk menyembunyikan label grup */}
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Navigasi Utama</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  {item.isLink ? (
                    <SidebarMenuButton isActive={activeSection === item.id} tooltip={item.label} asChild>
                      <Link href={item.href || "#"} className="w-full">
                        <item.icon />
                        <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  ) : (
                    <SidebarMenuButton
                      isActive={activeSection === item.id}
                      onClick={() => onNavigate(item.id)}
                      tooltip={item.label}
                    >
                      <item.icon />
                      {/* Menggunakan group-data-[collapsible=icon]:hidden untuk menyembunyikan label menu */}
                      <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          {/* Menggunakan group-data-[collapsible=icon]:hidden untuk menyembunyikan label grup */}
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Pengaturan</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeSection === "settings"}
                  onClick={() => onNavigate("settings")}
                  tooltip="Pengaturan"
                >
                  <Settings />
                  {/* Menggunakan group-data-[collapsible=icon]:hidden untuk menyembunyikan label menu */}
                  <span className="group-data-[collapsible=icon]:hidden">Pengaturan</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Pintasan Darurat & Bantuan - Dipindahkan ke bawah Pengaturan */}
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
            Pintasan Darurat & Bantuan
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                {/* Using regular Button to retain custom background colors */}
                <Button
                  className="w-full flex items-center justify-start space-x-2 bg-locus-red-danger text-white hover:bg-locus-red-danger/90
                             group-data-[collapsible=icon]:!w-8 group-data-[collapsible=icon]:!h-8 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:rounded-full group-data-[collapsible=icon]:justify-center"
                >
                  <PhoneCall className="w-4 h-4 group-data-[collapsible=icon]:w-5 group-data-[collapsible=icon]:h-5" />
                  <span className="group-data-[collapsible=icon]:hidden">Hubungi Kepolisian</span>
                </Button>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Button
                  className="w-full flex items-center justify-start space-x-2 bg-locus-yellow-warning text-white hover:bg-locus-yellow-warning/90
                             group-data-[collapsible=icon]:!w-8 group-data-[collapsible=icon]:!h-8 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:rounded-full group-data-[collapsible=icon]:justify-center"
                >
                  <PhoneCall className="w-4 h-4 group-data-[collapsible=icon]:w-5 group-data-[collapsible=icon]:h-5" />
                  <span className="group-data-[collapsible=icon]:hidden">Hubungi Ambulans</span>
                </Button>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarHeader className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={activeSection === "profile"}
              onClick={() => onNavigate("profile")}
              tooltip="Profil Pengguna"
            >
              <Avatar className="w-6 h-6">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback>
                  <User className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              {/* Menggunakan group-data-[collapsible=icon]:hidden untuk menyembunyikan info pengguna */}
              <div className="flex flex-col items-start group-data-[collapsible=icon]:hidden">
                <span className="font-medium">{user.name}</span>
                <span className="text-xs text-locus-text-secondary">{user.email}</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={onLogout} tooltip="Keluar">
              <LogOut />
              {/* Menggunakan group-data-[collapsible=icon]:hidden untuk menyembunyikan label menu */}
              <span className="group-data-[collapsible=icon]:hidden">Keluar</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
    </Sidebar>
  )
}
