interface ProductRankingData {
  id: string
  sales_count: number
  rating_average: number
  review_count: number
  created_at: string
  last_sold: string
  supplier_rating: number
  stock: number
  views: number
}

export class ProductRanking {
  static calculateScore(product: ProductRankingData): number {
    const weights = {
      sales: 0.40,      // 40% - Sales volume
      rating: 0.25,     // 25% - Customer ratings
      reviews: 0.15,    // 15% - Number of reviews
      recency: 0.10,    // 10% - Recent activity
      supplier: 0.05,   // 5% - Supplier rating
      stock: 0.05       // 5% - Stock availability
    }

    // Sales Score (0-100)
    const salesScore = Math.min(product.sales_count * 2, 100)

    // Rating Score (0-100)
    const ratingScore = (product.rating_average / 5) * 100

    // Reviews Score (0-100)
    const reviewsScore = Math.min(product.review_count * 5, 100)

    // Recency Score (0-100) - Higher for recent sales
    const daysSinceLastSale = product.last_sold 
      ? Math.floor((Date.now() - new Date(product.last_sold).getTime()) / (1000 * 60 * 60 * 24))
      : 365
    const recencyScore = Math.max(100 - daysSinceLastSale, 0)

    // Supplier Score (0-100)
    const supplierScore = (product.supplier_rating / 5) * 100

    // Stock Score (0-100)
    const stockScore = product.stock > 0 ? (product.stock > 10 ? 100 : product.stock * 10) : 0

    // Calculate weighted score
    const totalScore = 
      (salesScore * weights.sales) +
      (ratingScore * weights.rating) +
      (reviewsScore * weights.reviews) +
      (recencyScore * weights.recency) +
      (supplierScore * weights.supplier) +
      (stockScore * weights.stock)

    return Math.round(totalScore)
  }

  static getTrendingProducts(products: ProductRankingData[]): ProductRankingData[] {
    // Products with high recent activity
    const now = Date.now()
    const sevenDaysAgo = now - (7 * 24 * 60 * 60 * 1000)

    return products
      .filter(p => new Date(p.last_sold).getTime() > sevenDaysAgo)
      .sort((a, b) => this.calculateScore(b) - this.calculateScore(a))
      .slice(0, 20)
  }

  static getBestSellers(products: ProductRankingData[]): ProductRankingData[] {
    return products
      .sort((a, b) => b.sales_count - a.sales_count)
      .slice(0, 20)
  }

  static getTopRated(products: ProductRankingData[]): ProductRankingData[] {
    return products
      .filter(p => p.review_count >= 5) // Minimum 5 reviews
      .sort((a, b) => {
        if (b.rating_average !== a.rating_average) {
          return b.rating_average - a.rating_average
        }
        return b.review_count - a.review_count
      })
      .slice(0, 20)
  }

  static getNewArrivals(products: ProductRankingData[]): ProductRankingData[] {
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000)
    
    return products
      .filter(p => new Date(p.created_at).getTime() > thirtyDaysAgo)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 20)
  }

  static getCategoryRanking(products: ProductRankingData[], category: string): ProductRankingData[] {
    return products
      .map(p => ({ ...p, score: this.calculateScore(p) }))
      .sort((a, b) => b.score - a.score)
  }

  static getRecommendations(
    userHistory: string[], 
    products: ProductRankingData[]
  ): ProductRankingData[] {
    // Simple collaborative filtering
    // In production, use ML algorithms
    
    const viewedProducts = new Set(userHistory)
    const recommendations = products
      .filter(p => !viewedProducts.has(p.id))
      .map(p => ({ ...p, score: this.calculateScore(p) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)

    return recommendations
  }
}

export const updateProductViews = async (productId: string) => {
  // Update view count in database
  try {
    await fetch('/api/products/views', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId })
    })
  } catch (error) {
    console.error('Failed to update product views:', error)
  }
}

export const trackProductSale = async (productId: string, quantity: number) => {
  // Update sales count in database
  try {
    await fetch('/api/products/sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity })
    })
  } catch (error) {
    console.error('Failed to track product sale:', error)
  }
}