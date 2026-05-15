'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useSession } from 'next-auth/react'
import {
  Calendar, Clock, CheckCircle2, XCircle, UserCheck,
  Save, AlertTriangle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

interface Employee {
  id: number
  fullName: string
  avatar: string | null
  role: string
}

interface AttendanceRecord {
  userId: number
  arrivedAt: string
  leftAt: string
  note: string
  present: boolean
}

export default function AttendancePage() {
  const { data: session } = useSession()
  const t = useTranslations('attendance')
  const [employees, setEmployees] = useState<Employee[]>([])
  const [attendance, setAttendance] = useState<Record<number, AttendanceRecord>>({})
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    const res = await fetch('/api/employees')
    const data = await res.json()
    setEmployees(data)
    const initial: Record<number, AttendanceRecord> = {}
    data.forEach((emp: Employee) => {
      initial[emp.id] = {
        userId: emp.id,
        arrivedAt: '09:00',
        leftAt: '18:00',
        note: '',
        present: true
      }
    })
    setAttendance(initial)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const records = Object.values(attendance).filter(r => r.present)

      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, records })
      })

      if (res.ok) {
        toast.success(t('saved'))
      } else {
        throw new Error('Failed')
      }
    } catch (error) {
      toast.error(t('error'))
    } finally {
      setLoading(false)
    }
  }

  const isBoshliq = session?.user?.role === 'BOSHLIQ' || session?.user?.role === 'ADMIN'

  if (!isBoshliq) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t('noAccess')}</h2>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
          <Calendar className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('title')}</h1>
          <p className="text-gray-500 dark:text-gray-400">{t('subtitle')}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
      >
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t('selectDate')}
        </label>
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full max-w-xs h-12 rounded-xl"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {t('employeeList')}
          </h2>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {employees.map((employee, index) => (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 hover:bg-blue-50/50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="flex items-center gap-4 flex-wrap">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center">
                  {employee.avatar ? (
                    <img src={employee.avatar} alt={employee.fullName} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <span className="font-bold text-gray-600 dark:text-gray-300">
                      {employee.fullName.charAt(0)}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-[150px]">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{employee.fullName}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{employee.role}</p>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setAttendance(prev => ({
                      ...prev,
                      [employee.id]: {
                        ...prev[employee.id],
                        present: !prev[employee.id]?.present
                      }
                    }))
                  }}
                  className={`
                    px-4 py-2 rounded-xl font-medium transition-all
                    ${attendance[employee.id]?.present 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-200' 
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-gray-400'}
                  `}
                >
                  {attendance[employee.id]?.present ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      {t('present')}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <XCircle className="w-4 h-4" />
                      {t('absent')}
                    </span>
                  )}
                </motion.button>

                {attendance[employee.id]?.present && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    className="flex items-center gap-2"
                  >
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <Input
                        type="time"
                        value={attendance[employee.id]?.arrivedAt}
                        onChange={(e) => {
                          setAttendance(prev => ({
                            ...prev,
                            [employee.id]: {
                              ...prev[employee.id],
                              arrivedAt: e.target.value
                            }
                          }))
                        }}
                        className="w-24 h-10 rounded-lg"
                      />
                    </div>
                    <span className="text-gray-400">-</span>
                    <Input
                      type="time"
                      value={attendance[employee.id]?.leftAt}
                      onChange={(e) => {
                        setAttendance(prev => ({
                          ...prev,
                          [employee.id]: {
                            ...prev[employee.id],
                            leftAt: e.target.value
                          }
                        }))
                      }}
                      className="w-24 h-10 rounded-lg"
                    />
                  </motion.div>
                )}

                <Input
                  placeholder={t('note')}
                  value={attendance[employee.id]?.note || ''}
                  onChange={(e) => {
                    setAttendance(prev => ({
                      ...prev,
                      [employee.id]: {
                        ...prev[employee.id],
                        note: e.target.value
                      }
                    }))
                  }}
                  className="w-48 h-10 rounded-lg"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-lg font-semibold rounded-xl shadow-lg shadow-blue-200 dark:shadow-blue-900/30"
            >
              <Save className="w-5 h-5 mr-2" />
              {loading ? t('saving') : t('saveAttendance')}
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}