'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession, signOut } from 'next-auth/react'
import { usePathname, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import {
  LayoutDashboard, Package, ArrowDownLeft, ArrowUpRight,
  Users, Calendar, FileText, Bell, LogOut,
  ChevronLeft, ChevronRight, UserCircle, Shield,
  Store
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'dashboard', path: '/dashboard', roles: ['ADMIN', 'BOSHLIQ', 'SOTUVCHI', 'OMBORCHI'] },
  { icon: Package, label: 'products', path: '/products', roles: ['ADMIN', 'BOSHLIQ', 'SOTUVCHI', 'OMBORCHI'] },
  { icon: ArrowDownLeft, label: 'income', path: '/transactions/income', roles: ['ADMIN', 'BOSHLIQ', 'OMBORCHI'] },
  { icon: ArrowUpRight, label: 'expense', path: '/transactions/expense', roles: ['ADMIN', 'BOSHLIQ', 'SOTUVCHI'] },
  { icon: Users, label: 'employees', path: '/employees', roles: ['ADMIN', 'BOSHLIQ'] },
  { icon: Calendar, label: 'attendance', path: '/attendance', roles: ['ADMIN', 'BOSHLIQ'] },
  { icon: FileText, label: 'reports', path: '/reports', roles: ['ADMIN', 'BOSHLIQ'] },
  { icon: Bell, label: 'notifications', path: '/notifications', roles: ['ADMIN', 'BOSHLIQ', 'SOTUVCHI', 'OMBORCHI'] },
  { icon: Shield, label: 'admin', path: '/admin/users', roles: ['ADMIN'] },
]

export function Sidebar() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('sidebar')
  const [collapsed, setCollapsed] = useState(false)

  const userRole = session?.user?.role as string
  const filteredItems = menuItems.filter(item => item.roles.includes(userRole))

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      className="fixed left-0 top-0 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white z-50 shadow-2xl flex flex-col"
    >
      {/* Logo */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight">Do'kon</h1>
                <p className="text-xs text-slate-400">Tizimi</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-xl hover:bg-slate-700/50 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* User Info */}
      <div className="p-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer"
          onClick={() => router.push('/profile')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center flex-shrink-0">
            {session?.user?.image ? (
              <img src={session.user.image} alt="" className="w-full h-full object-cover rounded-xl" />
            ) : (
              <UserCircle className="w-6 h-6 text-white" />
            )}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden"
              >
                <p className="font-semibold text-sm truncate">{session?.user?.name}</p>
                <p className="text-xs text-slate-400">{userRole}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="px-3 py-4 space-y-1 flex-1">
        {filteredItems.map((item, index) => {
          const isActive = pathname.includes(item.path)
          const Icon = item.icon

          return (
            <motion.button
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push(item.path)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative
                ${isActive 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}
              `}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : ''}`} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="font-medium text-sm whitespace-nowrap overflow-hidden"
                  >
                    {t(item.label)}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && !collapsed && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute right-3 w-2 h-2 rounded-full bg-white"
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700/50">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => signOut()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-medium text-sm"
              >
                {t('logout')}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.aside>
  )
}