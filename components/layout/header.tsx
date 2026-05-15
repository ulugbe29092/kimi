'use client'

import { motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { Bell, Search, Moon, Sun, Globe } from 'lucide-react'
import { useState, useEffect } from 'react'

export function Header() {
  const { data: session } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(0)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const getPageTitle = () => {
    if (pathname.includes('/dashboard')) return 'Boshqaruv paneli'
    if (pathname.includes('/products')) return 'Mahsulotlar'
    if (pathname.includes('/transactions/income')) return 'Kirim'
    if (pathname.includes('/transactions/expense')) return 'Chiqim'
    if (pathname.includes('/employees')) return 'Xodimlar'
    if (pathname.includes('/attendance')) return 'Davomat'
    if (pathname.includes('/reports')) return 'Hisobotlar'
    if (pathname.includes('/notifications')) return 'Bildirishnomalar'
    if (pathname.includes('/admin')) return 'Admin panel'
    if (pathname.includes('/profile')) return 'Profil'
    return 'Do'kon Tizimi'
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-40"
    >
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{getPageTitle()}</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {new Date().toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Qidirish..."
            className="pl-9 pr-4 py-2 rounded-xl bg-gray-100 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
          />
        </div>

        {/* Language */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
        >
          <Globe className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </motion.button>

        {/* Dark Mode */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-amber-500" />
          ) : (
            <Moon className="w-5 h-5 text-gray-600" />
          )}
        </motion.button>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push('/notifications')}
          className="relative p-2 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
        >
          <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          {notifications > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold">
              {notifications}
            </span>
          )}
        </motion.button>

        {/* User */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-2 pl-4 border-l border-gray-200 dark:border-gray-700"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <span className="text-sm font-bold text-white">
              {session?.user?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-medium text-gray-900 dark:text-white">{session?.user?.name}</p>
            <p className="text-xs text-gray-500">{session?.user?.role}</p>
          </div>
        </motion.div>
      </div>
    </motion.header>
  )
}