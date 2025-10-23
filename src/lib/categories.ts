export const CATEGORIES = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: '📱',
    subcategories: [
      'Smartphones', 'Laptops', 'Tablets', 'Headphones', 'Cameras', 
      'Smart Watches', 'Gaming', 'Audio Systems', 'Accessories'
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: '👗',
    subcategories: [
      'Men\'s Clothing', 'Women\'s Clothing', 'Kids\' Clothing', 'Shoes', 
      'Bags', 'Jewelry', 'Watches', 'Sunglasses', 'Accessories'
    ]
  },
  {
    id: 'home-kitchen',
    name: 'Home & Kitchen',
    icon: '🏠',
    subcategories: [
      'Kitchen Appliances', 'Home Decor', 'Furniture', 'Bedding', 
      'Bath', 'Storage', 'Cleaning', 'Garden', 'Tools'
    ]
  },
  {
    id: 'health-beauty',
    name: 'Health & Beauty',
    icon: '💄',
    subcategories: [
      'Skincare', 'Makeup', 'Hair Care', 'Fragrances', 'Health Supplements', 
      'Personal Care', 'Fitness', 'Wellness', 'Medical'
    ]
  },
  {
    id: 'sports-fitness',
    name: 'Sports & Fitness',
    icon: '⚽',
    subcategories: [
      'Exercise Equipment', 'Sports Gear', 'Outdoor Recreation', 'Team Sports', 
      'Fitness Accessories', 'Yoga', 'Running', 'Cycling', 'Swimming'
    ]
  },
  {
    id: 'books-media',
    name: 'Books & Media',
    icon: '📚',
    subcategories: [
      'Books', 'E-books', 'Audiobooks', 'Movies', 'Music', 
      'Games', 'Educational', 'Magazines', 'Comics'
    ]
  },
  {
    id: 'toys-games',
    name: 'Toys & Games',
    icon: '🧸',
    subcategories: [
      'Action Figures', 'Dolls', 'Board Games', 'Puzzles', 'Educational Toys', 
      'Electronic Toys', 'Outdoor Toys', 'Baby Toys', 'Collectibles'
    ]
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: '🚗',
    subcategories: [
      'Car Accessories', 'Motorcycle Parts', 'Tools', 'Electronics', 
      'Exterior', 'Interior', 'Maintenance', 'Tires', 'Oils'
    ]
  },
  {
    id: 'baby-products',
    name: 'Baby Products',
    icon: '👶',
    subcategories: [
      'Baby Care', 'Feeding', 'Diapering', 'Baby Gear', 'Toys', 
      'Clothing', 'Safety', 'Health', 'Nursery'
    ]
  },
  {
    id: 'pet-supplies',
    name: 'Pet Supplies',
    icon: '🐕',
    subcategories: [
      'Dog Supplies', 'Cat Supplies', 'Bird Supplies', 'Fish Supplies', 
      'Small Animals', 'Pet Food', 'Toys', 'Health', 'Grooming'
    ]
  },
  {
    id: 'office-supplies',
    name: 'Office Supplies',
    icon: '📎',
    subcategories: [
      'Stationery', 'Office Electronics', 'Furniture', 'Storage', 
      'Printing', 'Binding', 'Presentation', 'Planning', 'Art Supplies'
    ]
  },
  {
    id: 'grocery-food',
    name: 'Grocery & Food',
    icon: '🛒',
    subcategories: [
      'Fresh Produce', 'Packaged Foods', 'Beverages', 'Snacks', 
      'Dairy', 'Frozen Foods', 'Organic', 'International', 'Gourmet'
    ]
  },
  {
    id: 'jewelry-accessories',
    name: 'Jewelry & Accessories',
    icon: '💎',
    subcategories: [
      'Fine Jewelry', 'Fashion Jewelry', 'Watches', 'Handbags', 
      'Wallets', 'Belts', 'Scarves', 'Hair Accessories', 'Sunglasses'
    ]
  },
  {
    id: 'musical-instruments',
    name: 'Musical Instruments',
    icon: '🎸',
    subcategories: [
      'Guitars', 'Keyboards', 'Drums', 'Wind Instruments', 'String Instruments', 
      'Audio Equipment', 'Accessories', 'Sheet Music', 'Recording'
    ]
  },
  {
    id: 'tools-hardware',
    name: 'Tools & Hardware',
    icon: '🔧',
    subcategories: [
      'Hand Tools', 'Power Tools', 'Hardware', 'Electrical', 'Plumbing', 
      'Safety Equipment', 'Measuring Tools', 'Storage', 'Workshop'
    ]
  },
  {
    id: 'art-crafts',
    name: 'Art & Crafts',
    icon: '🎨',
    subcategories: [
      'Drawing Supplies', 'Painting Supplies', 'Craft Materials', 'Sewing', 
      'Knitting', 'Scrapbooking', 'Jewelry Making', 'Woodworking', 'Pottery'
    ]
  }
]

export const getCategory = (id: string) => {
  return CATEGORIES.find(cat => cat.id === id)
}

export const getAllSubcategories = () => {
  return CATEGORIES.flatMap(cat => 
    cat.subcategories.map(sub => ({
      category: cat.name,
      subcategory: sub,
      categoryId: cat.id
    }))
  )
}