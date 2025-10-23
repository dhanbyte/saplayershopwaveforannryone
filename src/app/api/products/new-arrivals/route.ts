import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const { data: products, error } = await supabase
      .from('supplier_products')
      .select(`
        *,
        suppliers (name, business_name),
        product_stats (
          rating_average,
          review_count
        )
      `)
      .eq('is_active', true)
      .gte('created_at', thirtyDaysAgo.toISOString())
      .order('created_at', { ascending: false })
      .limit(20)

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch new arrivals' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      products
    })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}