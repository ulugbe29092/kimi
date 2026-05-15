'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import {
  ArrowDownLeft, Package, Plus, Minus, Save,
  X, Search, CheckCircle2
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

interface Product {
  id: number
  name: string
  image: string | null
  buyPrice: number
  stock: number
}

interface TransactionItem {
  productId: number
  productName: string
  quantity: number
  note: string
}

export default function IncomePage() {
  const { data: session } = useSession()
  const t = useTranslations('transactions')
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [items, setItems] = useState<TransactionItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProducts()
  }, [search])

  const fetchProducts = async () => {
    const res = await fetch(`/api/products?search=${search}`)
    const data = await res.json()
    setProducts(data)
  }

  const addItem = (product: Product) => {
    if (items.find(i => i.productId === product.id)) {
      toast.warning(t('alreadyAdded'))
      return
    }
    setItems([...items, {
      productId: product.id,
      productName: product.name,
      quantity: 1,
      note: ''
    }])
  }

  const updateQuantity = (index: number, delta: number) => {
    const newItems = [...items]
    const newQty = newItems[index].quantity + delta
    if (newQty > 0) {
      newItems[index].quantity = newQty
      setItems(newItems)
    }
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    if (items.length === 0) {
      toast.error(t('noItems'))
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'KIRIM',
          items: items.map(i => ({
            productId: i.productId,
            quantity: i.quantity,
            note: i.note
          }))
        })
      })

      if (res.ok) {
        toast.success(t('incomeSuccess'))
        setItems([])
        router.refresh()
      } else {
        throw new Error('Failed')
      }
    } catch (error) {
      toast.error(t('error'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg">
          <ArrowDownLeft className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('incomeTitle')}</h1>
          <p className="text-gray-500 dark:text-gray-400">{t('incomeSubtitle')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Selection */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {t('selectProduct')}
          </h2>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder={t('searchProduct')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 rounded-xl"
            />
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {products.map((product) => (
              <motion.button
                key={product.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addItem(product)}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-slate-700/50 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center">
                  <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white">{product.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {t('stock')}: {product.stock} | {t('price')}: ${product.buyPrice}
                  </div>
                </div>
                <Plus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Selected Items */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {t('selectedItems')} ({items.length})
          </h2>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Package className="w-16 h-16 mb-4 opacity-50" />
              <p>{t('noItemsSelected')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => (
                <motion.div
                  key={item.productId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-gray-900 dark:text-white">{item.productName}</span>
                    <button
                      onClick={() => removeItem(index)}
                      className="p-1 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(index, -1)}
                        className="p-2 rounded-lg bg-gray-200 dark:bg-slate-600 hover:bg-gray-300 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </motion.button>
                      <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(index, 1)}
                        className="p-2 rounded-lg bg-gray-200 dark:bg-slate-600 hover:bg-gray-300 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.button>
                    </div>

                    <Input
                      placeholder={t('note')}
                      value={item.note}
                      onChange={(e) => {
                        const newItems = [...items]
                        newItems[index].note = e.target.value
                        setItems(newItems)
                      }}
                      className="flex-1 h-10 rounded-lg"
                    />
                  </div>
                </motion.div>
              ))}

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-lg font-semibold rounded-xl shadow-lg shadow-emerald-200 dark:shadow-emerald-900/30"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      <Save className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      {t('saveIncome')}
                    </>
                  )}
                </Button>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}