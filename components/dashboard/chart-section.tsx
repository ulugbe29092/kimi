'use client'

import { motion } from 'framer-motion'
import { BarChart3, TrendingUp } from 'lucide-react'

export function ChartSection() {
  // Mock data for demo
  const data = [
    { day: 'Du', income: 45000, expense: 32000 },
    { day: 'Se', income: 52000, expense: 38000 },
    { day: 'Ch', income: 48000, expense: 35000 },
    { day: 'Pa', income: 61000, expense: 42000 },
    { day: 'Ju', income: 55000, expense: 39000 },
    { day: 'Sh', income: 67000, expense: 45000 },
    { day: 'Ya', income: 58000, expense: 41000 },
  ]

  const maxValue = Math.max(...data.map(d => Math.max(d.income, d.expense)))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/30">
            <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Haftalik statistika</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">Kirim va chiqim dinamikasi</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-xs text-gray-500">Kirim</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-xs text-gray-500">Chiqim</span>
          </div>
        </div>
      </div>

      <div className="flex items-end gap-4 h-64">
        {data.map((item, index) => (
          <motion.div
            key={item.day}
            initial={{ height: 0 }}
            animate={{ height: '100%' }}
            transition={{ delay: index * 0.1 }}
            className="flex-1 flex flex-col items-center gap-2"
          >
            <div className="flex-1 w-full flex items-end gap-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.income / maxValue) * 100}%` }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                className="flex-1 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg opacity-80 hover:opacity-100 transition-opacity"
              />
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.expense / maxValue) * 100}%` }}
                transition={{ delay: index * 0.1 + 0.05, type: 'spring' }}
                className="flex-1 bg-gradient-to-t from-orange-500 to-orange-400 rounded-t-lg opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{item.day}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}