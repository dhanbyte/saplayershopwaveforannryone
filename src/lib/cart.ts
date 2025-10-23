'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartItem {
  id: string
  name: string
  price: number
  original_price?: number
  image: string
  quantity: number
  supplier_id: string
  supplier_name: string
  stock: number
  variant?: {
    size?: string
    color?: string
  }
}

interface CartStore {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  getItemsBySupplier: () => Record<string, CartItem[]>
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) => {
        set((state) => {
          const existingItem = state.items.find(item => item.id === newItem.id)
          
          if (existingItem) {
            return {
              items: state.items.map(item =>
                item.id === newItem.id
                  ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
                  : item
              )
            }
          }
          
          return {
            items: [...state.items, { ...newItem, quantity: 1 }]
          }
        })
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id)
        }))
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }

        set((state) => ({
          items: state.items.map(item =>
            item.id === id
              ? { ...item, quantity: Math.min(quantity, item.stock) }
              : item
          )
        }))
      },

      clearCart: () => {
        set({ items: [] })
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0)
      },

      getItemsBySupplier: () => {
        const items = get().items
        return items.reduce((acc, item) => {
          if (!acc[item.supplier_id]) {
            acc[item.supplier_id] = []
          }
          acc[item.supplier_id].push(item)
          return acc
        }, {} as Record<string, CartItem[]>)
      }
    }),
    {
      name: 'cart-storage',
    }
  )
)

// Wishlist Store
interface WishlistItem {
  id: string
  name: string
  price: number
  original_price?: number
  image: string
  supplier_name: string
}

interface WishlistStore {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string) => void
  isInWishlist: (id: string) => boolean
  clearWishlist: () => void
}

export const useWishlist = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) => {
        set((state) => {
          const exists = state.items.find(item => item.id === newItem.id)
          if (exists) return state
          
          return {
            items: [...state.items, newItem]
          }
        })
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id)
        }))
      },

      isInWishlist: (id) => {
        return get().items.some(item => item.id === id)
      },

      clearWishlist: () => {
        set({ items: [] })
      }
    }),
    {
      name: 'wishlist-storage',
    }
  )
)

// Recently Viewed Store
interface RecentlyViewedItem {
  id: string
  name: string
  price: number
  image: string
  viewedAt: number
}

interface RecentlyViewedStore {
  items: RecentlyViewedItem[]
  addItem: (item: Omit<RecentlyViewedItem, 'viewedAt'>) => void
  clearHistory: () => void
}

export const useRecentlyViewed = create<RecentlyViewedStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) => {
        set((state) => {
          const filteredItems = state.items.filter(item => item.id !== newItem.id)
          const updatedItems = [
            { ...newItem, viewedAt: Date.now() },
            ...filteredItems
          ].slice(0, 20) // Keep only last 20 items

          return { items: updatedItems }
        })
      },

      clearHistory: () => {
        set({ items: [] })
      }
    }),
    {
      name: 'recently-viewed-storage',
    }
  )
)