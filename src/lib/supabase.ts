import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Supplier {
  id: string
  email: string
  name: string
  phone?: string
  business_name?: string
  is_approved: boolean
  created_at: string
}

export interface SupplierProduct {
  id: string
  supplier_id: string
  name: string
  description?: string
  price: number
  original_price?: number
  images: string[]
  category?: string
  subcategory?: string
  stock: number
  sku?: string
  is_active: boolean
  created_at: string
}

export interface SupplierOrder {
  id: string
  supplier_id: string
  customer_name: string
  customer_email?: string
  customer_phone?: string
  total_amount: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shipping_address?: string
  created_at: string
}

export interface SupplierOrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  created_at: string
}