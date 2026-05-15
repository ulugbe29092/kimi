'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import {
  ArrowUpRight, Package, Plus, Minus, Save,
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

export default function ExpensePage() {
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
    if (product.stock <= 0) {
      toast.error('Qoldiq yetarli emas!')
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
    const product = products.find(p => p.id === newItems[index].productId)
    const newQty = newItems[index].quantity + delta
    if (newQty > 0 && product && newQty <= product.stock) {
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
          type: 'CHIQIM',
          items: items.map(i => ({
            productId: i.productId,
            quantity: i.quantity,
            note: i.note
          }))
        })
      })

      if (res.ok) {
        toast.success(t('expenseSuccess'))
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
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-lg">
          <ArrowUpRight className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('expenseTitle')}</h1>
          <p className="text-gray-500 dark:text-gray-400">{t('expenseSubtitle')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
                disabled={product.stock <= 0}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-colors text-left
                  ${product.stock > 0 
                    ? 'bg-gray-50 dark:bg-slate-700/50 hover:bg-orange-50 dark:hover:bg-slate-700' 
                    : 'bg-gray-100 dark:bg-slate-800 opacity-50 cursor-not-allowed'}
                `}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 flex items-center justify-center">
                  <Package className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white">{product.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {t('stock')}: <span className={product.stock < 5 ? 'text-red-500 font-bold' : ''}>{product.stock}</span> | {t('price')}: ${product.buyPrice}
                  </div>
                </div>
                <Plus className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </motion.button>
            ))}
          </div>
        </motion.div>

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
                  className="w-full h-14 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-lg font-semibold rounded-xl shadow-lg shadow-orange-200 dark:shadow-orange-900/30"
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
                      {t('saveExpense')}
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