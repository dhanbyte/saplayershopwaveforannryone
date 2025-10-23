import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { ProductRanking } from '@/lib/ranking'

export async function GET() {
  try {
    const { data: products, error } = await supabase
      .from('supplier_products')
      .select(`
        *,
        suppliers (name, business_name),
        product_stats (
          sales_count,
          rating_average,
          review_count,
          last_sold,
          views
        )
      `)
      .eq('is_active', true)
      .limit(50)

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch products' },
        { status: 500 }
      )
    }

    // Calculate trending products using ranking algorithm
    const productsWithStats = products.map(product => ({
      ...product,
      sales_count: product.product_stats?.sales_count || 0,
      rating_average: product.product_stats?.rating_average || 0,
      review_count: product.product_stats?.review_count || 0,
      last_sold: product.product_stats?.last_sold || product.created_at,
      supplier_rating: 4.5, // Default supplier rating
      views: product.product_stats?.views || 0
    }))

    const trendingProducts = ProductRanking.getTrendingProducts(productsWithStats)

    return NextResponse.json({
      success: true,
      products: trendingProducts
    })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}