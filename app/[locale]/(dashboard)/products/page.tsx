'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import {
  Search, Plus, Package, Edit2, Trash2, ArrowUpDown,
  Filter, Image as ImageIcon, TrendingUp,
  TrendingDown, AlertTriangle
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

interface Product {
  id: number
  name: string
  image: string | null
  buyPrice: number
  sellPrice: number
  stock: number
  totalIncome: number
  totalExpense: number
  createdAt: string
}

export default function ProductsPage() {
  const { data: session } = useSession()
  const t = useTranslations('products')
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState<string>('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  useEffect(() => {
    fetchProducts()
  }, [search])

  const fetchProducts = async () => {
    try {
      const res = await fetch(`/api/products?search=${search}`)
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      toast.error(t('fetchError'))
    } finally {
      setLoading(false)
    }
  }

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
  }

  const sortedProducts = [...products].sort((a, b) => {
    const aVal = a[sortField as keyof Product]
    const bVal = b[sortField as keyof Product]
    if (typeof aVal === 'string') {
      return sortOrder === 'asc' 
        ? aVal.localeCompare(bVal as string) 
        : (bVal as string).localeCompare(aVal)
    }
    return sortOrder === 'asc' 
      ? (aVal as number) - (bVal as number) 
      : (bVal as number) - (aVal as number)
  })

  const canAddProduct = ['ADMIN', 'BOSHLIQ', 'SOTUVCHI', 'OMBORCHI'].includes(session?.user?.role || '')
  const canDeleteProduct = ['ADMIN', 'BOSHLIQ'].includes(session?.user?.role || '')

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
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('title')}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{t('subtitle')}</p>
        </div>

        <div className="flex items-center gap-3">
          {canAddProduct && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => router.push('/products/add')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30"
              >
                <Plus className="w-4 h-4 mr-2" />
                {t('addProduct')}
              </Button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-4"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder={t('searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 rounded-xl border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3 py-2">
              <Package className="w-4 h-4 mr-1" />
              {products.length} {t('total')}
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Products Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-slate-900/50">
                {[
                  { key: 'name', label: t('name') },
                  { key: 'stock', label: t('stock') },
                  { key: 'buyPrice', label: t('buyPrice') },
                  { key: 'sellPrice', label: t('sellPrice') },
                  { key: 'profit', label: t('profit') },
                  { key: 'actions', label: t('actions') },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => col.key !== 'actions' && col.key !== 'profit' && handleSort(col.key)}
                    className={`
                      px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider
                      ${col.key !== 'actions' && col.key !== 'profit' ? 'cursor-pointer hover:text-blue-600 transition-colors' : ''}
                    `}
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {col.key === sortField && col.key !== 'actions' && (
                        <ArrowUpDown className="w-3 h-3" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              <AnimatePresence>
                {sortedProducts.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-blue-50/50 dark:hover:bg-slate-700/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center">
                          {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-xl" />
                          ) : (
                            <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">{product.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(product.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${product.stock < 5 ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
                          {product.stock}
                        </span>
                        {product.stock < 5 && (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                          >
                            <AlertTriangle className="w-4 h-4 text-red-500" />
                          </motion.div>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        <span className="text-green-600 dark:text-green-400">+{product.totalIncome}</span>
                        {' / '}
                        <span className="text-red-600 dark:text-red-400">-{product.totalExpense}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center text-gray-900 dark:text-white">
                        <TrendingDown className="w-4 h-4 mr-1 text-orange-500" />
                        ${product.buyPrice.toLocaleString()}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center text-gray-900 dark:text-white">
                        <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
                        ${product.sellPrice.toLocaleString()}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                        ${(product.sellPrice - product.buyPrice).toLocaleString()}
                      </Badge>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => router.push(`/products/${product.id}`)}
                          className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </motion.button>
                        {canDeleteProduct && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {products.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16"
          >
            <Package className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noProducts')}</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}