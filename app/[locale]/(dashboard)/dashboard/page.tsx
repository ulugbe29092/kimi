'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { 
  Users, Package, TrendingUp, TrendingDown, 
  DollarSign, Bell, Clock, Activity,
  ArrowUpRight, ArrowDownRight, PackageX
} from 'lucide-react'
import { StatCard } from '@/components/dashboard/stat-card'
import { ChartSection } from '@/components/dashboard/chart-section'
import { RecentActivity } from '@/components/dashboard/recent-activity'

interface DashboardStats {
  totalEmployees: number
  todayAttendance: number
  totalProducts: number
  todayIncome: number
  todayExpense: number
  totalStock: number
  todayProfit: number
  lowStockCount: number
  recentTransactions: any[]
  recentNotifications: any[]
}

export default function DashboardPage() {
  const { data: session } = useSession()
  const t = useTranslations('dashboard')
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const res = await fetch('/api/dashboard/stats')
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (!stats) return null

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Welcome */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t('welcome', { name: session?.user?.name })}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Bugun: {new Date().toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={itemVariants}>
          <StatCard
            title={t('totalEmployees')}
            value={stats.totalEmployees}
            icon={<Users className="w-6 h-6" />}
            trend={+12}
            color="blue"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title={t('todayAttendance')}
            value={stats.todayAttendance}
            subtitle={`${Math.round((stats.todayAttendance / (stats.totalEmployees || 1)) * 100)}%`}
            icon={<Clock className="w-6 h-6" />}
            trend={+5}
            color="green"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title={t('totalProducts')}
            value={stats.totalProducts}
            icon={<Package className="w-6 h-6" />}
            trend={+8}
            color="purple"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title={t('lowStock')}
            value={stats.lowStockCount}
            icon={<PackageX className="w-6 h-6" />}
            trend={stats.lowStockCount > 0 ? -1 : 0}
            color="red"
            alert={stats.lowStockCount > 0}
          />
        </motion.div>
      </div>

      {/* Financial Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <motion.div variants={itemVariants}>
          <StatCard
            title={t('todayIncome')}
            value={stats.todayIncome}
            prefix="$"
            icon={<TrendingUp className="w-6 h-6" />}
            trend={+15}
            color="emerald"
            large
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title={t('todayExpense')}
            value={stats.todayExpense}
            prefix="$"
            icon={<TrendingDown className="w-6 h-6" />}
            trend={-3}
            color="orange"
            large
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title={t('todayProfit')}
            value={stats.todayProfit}
            prefix="$"
            icon={<DollarSign className="w-6 h-6" />}
            trend={+22}
            color="indigo"
            large
          />
        </motion.div>
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <ChartSection />
        </motion.div>
        <motion.div variants={itemVariants}>
          <RecentActivity transactions={stats.recentTransactions} />
        </motion.div>
      </div>
    </motion.div>
  )
}