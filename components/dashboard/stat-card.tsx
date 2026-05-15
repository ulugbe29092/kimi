'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight, AlertTriangle } from 'lucide-react'

interface StatCardProps {
  title: string
  value: number
  subtitle?: string
  prefix?: string
  icon: React.ReactNode
  trend: number
  color: string
  alert?: boolean
  large?: boolean
}

const colorMap: Record<string, string> = {
  blue: 'from-blue-500 to-blue-600 shadow-blue-200 dark:shadow-blue-900/30',
  green: 'from-emerald-500 to-emerald-600 shadow-emerald-200 dark:shadow-emerald-900/30',
  purple: 'from-purple-500 to-purple-600 shadow-purple-200 dark:shadow-purple-900/30',
  red: 'from-red-500 to-red-600 shadow-red-200 dark:shadow-red-900/30',
  emerald: 'from-emerald-500 to-teal-600 shadow-emerald-200 dark:shadow-emerald-900/30',
  orange: 'from-orange-500 to-amber-600 shadow-orange-200 dark:shadow-orange-900/30',
  indigo: 'from-indigo-500 to-violet-600 shadow-indigo-200 dark:shadow-indigo-900/30',
}

export function StatCard({ title, value, subtitle, prefix = '', icon, trend, color, alert, large }: StatCardProps) {
  const isPositive = trend >= 0

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 
        shadow-lg hover:shadow-xl transition-all duration-300
        ${large ? 'p-8' : 'p-6'}
        ${alert ? 'ring-2 ring-red-400 dark:ring-red-500' : ''}
      `}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorMap[color]} opacity-10 rounded-bl-full`} />

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${colorMap[color]} text-white shadow-lg`}>
            {icon}
          </div>

          {alert && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </motion.div>
          )}

          {!alert && trend !== 0 && (
            <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className={`font-bold text-gray-900 dark:text-white ${large ? 'text-3xl' : 'text-2xl'}`}>
              {prefix}{value.toLocaleString()}
            </span>
            {subtitle && (
              <span className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}