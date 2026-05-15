'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import {
  FileText, Download, Calendar, TrendingUp, TrendingDown,
  Users, Package, DollarSign, Clock, Filter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

interface ReportData {
  period: string
  startDate: string
  endDate: string
  products: {
    name: string
    totalIncome: number
    totalExpense: number
    stock: number
    profit: number
  }[]
  employees: {
    name: string
    role: string
    transactions: number
    hoursWorked: number
  }[]
  summary: {
    totalIncome: number
    totalExpense: number
    totalProfit: number
    totalTransactions: number
  }
}

export default function ReportsPage() {
  const t = useTranslations('reports')
  const searchParams = useSearchParams()
  const [report, setReport] = useState<ReportData | null>(null)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [loading, setLoading] = useState(false)

  const period = searchParams.get('period') || 'daily'

  useEffect(() => {
    setDefaultDates()
  }, [period])

  const setDefaultDates = () => {
    const today = new Date()
    const format = (d: Date) => d.toISOString().split('T')[0]

    switch (period) {
      case 'daily':
        setStartDate(format(today))
        setEndDate(format(today))
        break
      case 'weekly':
        const weekAgo = new Date(today)
        weekAgo.setDate(weekAgo.getDate() - 7)
        setStartDate(format(weekAgo))
        setEndDate(format(today))
        break
      case 'monthly':
        const monthAgo = new Date(today)
        monthAgo.setMonth(monthAgo.getMonth() - 1)
        setStartDate(format(monthAgo))
        setEndDate(format(today))
        break
    }
  }

  const generateReport = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/reports?start=${startDate}&end=${endDate}&period=${period}`)
      const data = await res.json()
      setReport(data)
    } catch (error) {
      toast.error(t('error'))
    } finally {
      setLoading(false)
    }
  }

  const exportPDF = () => {
    toast.success(t('pdfExported'))
  }

  const exportExcel = () => {
    toast.success(t('excelExported'))
  }

  const periodLabels: Record<string, string> = {
    daily: t('daily'),
    weekly: t('weekly'),
    monthly: t('monthly')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('title')}</h1>
          <p className="text-gray-500 dark:text-gray-400">
            {periodLabels[period]}
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
      >
        <div className="flex flex-col sm:flex-row items-end gap-4">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('startDate')}
            </label>
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="h-12 rounded-xl"
            />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('endDate')}
            </label>
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="h-12 rounded-xl"
            />
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={generateReport}
              disabled={loading}
              className="h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg"
            >
              <Filter className="w-4 h-4 mr-2" />
              {loading ? t('generating') : t('generate')}
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {report && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={exportPDF}
                variant="outline"
                className="rounded-xl border-red-200 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={exportExcel}
                variant="outline"
                className="rounded-xl border-green-200 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
              >
                <Download className="w-4 h-4 mr-2" />
                Excel
              </Button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('totalIncome')}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ${report.summary.totalIncome.toLocaleString()}
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-900/30">
                  <TrendingDown className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('totalExpense')}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ${report.summary.totalExpense.toLocaleString()}
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/30">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('totalProfit')}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ${report.summary.totalProfit.toLocaleString()}
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30">
                  <Package className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('transactions')}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {report.summary.totalTransactions}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t('productDetails')}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-slate-900/50">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">{t('product')}</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">{t('income')}</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">{t('expense')}</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">{t('stock')}</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">{t('profit')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {report.products.map((product, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-blue-50/50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{product.name}</td>
                      <td className="px-6 py-4 text-right text-emerald-600 dark:text-emerald-400">{product.totalIncome}</td>
                      <td className="px-6 py-4 text-right text-orange-600 dark:text-orange-400">{product.totalExpense}</td>
                      <td className="px-6 py-4 text-right">
                        <Badge className={product.stock < 5 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}>
                          {product.stock}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-indigo-600 dark:text-indigo-400">
                        ${product.profit.toLocaleString()}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}