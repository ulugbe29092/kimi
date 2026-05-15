'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import {
  Users, Search, UserPlus, Mail, Phone, MapPin,
  Shield, Clock, TrendingUp, MoreVertical, Edit2, Trash2
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

interface Employee {
  id: number
  fullName: string
  login: string
  role: string
  phone: string | null
  address: string | null
  avatar: string | null
  createdAt: string
  _count: {
    transactions: number
    attendance: number
  }
}

const roleColors: Record<string, string> = {
  ADMIN: 'from-red-500 to-rose-600',
  BOSHLIQ: 'from-blue-500 to-indigo-600',
  SOTUVCHI: 'from-emerald-500 to-teal-600',
  OMBORCHI: 'from-amber-500 to-orange-600'
}

const roleLabels: Record<string, string> = {
  ADMIN: 'Admin',
  BOSHLIQ: 'Boshliq',
  SOTUVCHI: 'Sotuvchi',
  OMBORCHI: 'Omborchi'
}

export default function EmployeesPage() {
  const { data: session } = useSession()
  const t = useTranslations('employees')
  const router = useRouter()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEmployees()
  }, [search])

  const fetchEmployees = async () => {
    try {
      const res = await fetch(`/api/employees?search=${search}`)
      const data = await res.json()
      setEmployees(data)
    } catch (error) {
      toast.error(t('fetchError'))
    } finally {
      setLoading(false)
    }
  }

  const isAdmin = session?.user?.role === 'ADMIN'

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('title')}</h1>
            <p className="text-gray-500 dark:text-gray-400">{t('subtitle')}</p>
          </div>
        </div>

        {isAdmin && (
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => router.push('/admin/users/add')}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {t('addEmployee')}
            </Button>
          </motion.div>
        )}
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-4"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder={t('searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-12 rounded-xl border-gray-200 dark:border-gray-700"
          />
        </div>
      </motion.div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {employees.map((employee, index) => (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${roleColors[employee.role]}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center overflow-hidden">
                      {employee.avatar ? (
                        <img src={employee.avatar} alt={employee.fullName} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl font-bold text-gray-600 dark:text-gray-300">
                          {employee.fullName.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{employee.fullName}</h3>
                      <Badge className={`bg-gradient-to-r ${roleColors[employee.role]} text-white text-xs mt-1`}>
                        {roleLabels[employee.role]}
                      </Badge>
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                        <MoreVertical className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Mail className="w-4 h-4" />
                    <span>{employee.login}</span>
                  </div>
                  {employee.phone && (
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Phone className="w-4 h-4" />
                      <span>{employee.phone}</span>
                    </div>
                  )}
                  {employee.address && (
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{employee.address}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-blue-600 dark:text-blue-400">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-bold">{employee._count.transactions}</span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t('transactions')}</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <Clock className="w-4 h-4" />
                      <span className="font-bold">{employee._count.attendance}</span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t('attendance')}</div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 rounded-xl"
                    onClick={() => router.push(`/employees/${employee.id}`)}
                  >
                    <Shield className="w-4 h-4 mr-1" />
                    {t('view')}
                  </Button>
                  {isAdmin && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      {t('delete')}
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}