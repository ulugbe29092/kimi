'use client'

import { motion } from 'framer-motion'
import { Activity, ArrowDownLeft, ArrowUpRight, Package } from 'lucide-react'

interface Transaction {
  id: number
  type: string
  quantity: number
  product: { name: string }
  creator: { fullName: string }
  createdAt: string
}

export function RecentActivity({ transactions }: { transactions: Transaction[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30">
          <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">So'nggi faoliyat</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">Oxirgi tranzaksiyalar</p>
        </div>
      </div>

      <div className="space-y-4">
        {transactions && transactions.length > 0 ? (
          transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-slate-700/50 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            >
              <div className={`p-2 rounded-lg ${transaction.type === 'KIRIM' ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-orange-100 dark:bg-orange-900/30'}`}>
                {transaction.type === 'KIRIM' ? (
                  <ArrowDownLeft className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <ArrowUpRight className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.product.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {transaction.creator.fullName} • {new Date(transaction.createdAt).toLocaleTimeString()}
                </p>
              </div>
              <div className={`text-sm font-bold ${transaction.type === 'KIRIM' ? 'text-emerald-600 dark:text-emerald-400' : 'text-orange-600 dark:text-orange-400'}`}>
                {transaction.type === 'KIRIM' ? '+' : '-'}{transaction.quantity}
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-400">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">Hozircha faoliyat yo'q</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}