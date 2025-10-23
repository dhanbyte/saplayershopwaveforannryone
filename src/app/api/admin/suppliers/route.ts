import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data: suppliers, error } = await supabase
      .from('suppliers')
      .select(`
        *,
        supplier_products (count),
        supplier_orders (count)
      `)
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch suppliers' },
        { status: 500 }
      )
    }

    // Remove passwords from response
    const sanitizedSuppliers = suppliers.map(({ password, ...supplier }) => supplier)

    return NextResponse.json({ suppliers: sanitizedSuppliers })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}