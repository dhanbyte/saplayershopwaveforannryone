import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const supplierId = request.headers.get('x-supplier-id')
    
    if (!supplierId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { data: orders, error } = await supabase
      .from('supplier_orders')
      .select(`
        *,
        supplier_order_items (
          *,
          supplier_products (name, images)
        )
      `)
      .eq('supplier_id', supplierId)
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch orders' },
        { status: 500 }
      )
    }

    return NextResponse.json({ orders })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}