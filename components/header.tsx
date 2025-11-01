"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Button } from "@/components/ui/button"
import { ShoppingBag, LogOut, Plus } from "lucide-react"

export function Header() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
      <div className="container-app flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/products" className="flex items-center gap-2 flex-shrink-0">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <span className="text-xl md:text-2xl font-bold text-foreground hidden sm:inline">WearMart</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-2 md:gap-4">
          <Link href="/add-product">
            <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white h-9 md:h-10 px-3 md:px-4 rounded-lg text-sm md:text-base">
              <Plus className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Add Product</span>
            </Button>
          </Link>

          {/* User Info */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="text-right hidden xs:block">
              <p className="text-xs md:text-sm font-medium text-foreground truncate">{user?.name}</p>
              <p className="text-xs text-neutral-600 truncate">{user?.email}</p>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-100 hover:bg-red-200 text-red-700 p-2 md:p-2.5 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
