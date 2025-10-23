import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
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
      .gte('product_stats.review_count', 5)
      .order('product_stats.rating_average', { ascending: false })
      .order('product_stats.review_count', { ascending: false })
      .limit(20)

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch top rated products' },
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