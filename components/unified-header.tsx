"use client"

import { Button } from "@/components/ui/button"
import { Settings, Orbit, LogOut, User } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { User as SupabaseUser } from "@supabase/supabase-js"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface UnifiedHeaderProps {
  variant?: "landing" | "dashboard"
  user?: SupabaseUser | null
}

export function UnifiedHeader({ variant = "landing", user }: UnifiedHeaderProps) {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/auth/login")
    setIsLoggingOut(false)
  }

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          {/* Orbital rings */}
          <div className="relative w-8 h-8">
            <div
              className="absolute inset-0 rounded-full border border-[#4CC9F0]/30 animate-spin"
              style={{ animationDuration: "8s" }}
            ></div>
            <div
              className="absolute inset-1 rounded-full border border-[#4361EE]/20 animate-spin"
              style={{ animationDuration: "12s", animationDirection: "reverse" }}
            ></div>

            {/* Central orb with gradient and glow */}
            <div className="absolute inset-2 bg-gradient-to-br from-[#3A0CA3] via-[#4361EE] to-[#4CC9F0] rounded-full flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(67,97,238,0.5)] transition-all duration-500 group-hover:scale-110">
              <Orbit className="h-3 w-3 text-white animate-pulse" />
            </div>

            {/* Floating particles */}
            <div className="absolute -top-1 -right-1 w-1 h-1 bg-[#4CC9F0] rounded-full animate-ping opacity-75"></div>
            <div
              className="absolute -bottom-1 -left-1 w-0.5 h-0.5 bg-[#4361EE] rounded-full animate-ping opacity-60"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-[#3A0CA3] to-[#4361EE] bg-clip-text text-transparent group-hover:from-[#4361EE] group-hover:to-[#4CC9F0] transition-all duration-500">
            Orbita
          </span>
        </Link>

        {variant === "landing" ? (
          <>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Возможности
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Тарифы
              </a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
                Отзывы
              </a>
            </nav>
            <div className="flex items-center space-x-3">
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-primary/10 text-muted-foreground hover:text-foreground"
                >
                  Войти
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Попробовать бесплатно
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-end">
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:bg-primary/10 transition-all duration-200 text-muted-foreground hover:text-foreground"
                  >
                    <User className="h-4 w-4 mr-2" />
                    {user.user_metadata?.company_name || user.email}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Настройки аккаунта</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      const html = document.documentElement
                      html.classList.toggle("dark")
                    }}
                  >
                    <div className="mr-2 h-4 w-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                    <span>Сменить тему</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} disabled={isLoggingOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{isLoggingOut ? "Выход..." : "Выйти"}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
