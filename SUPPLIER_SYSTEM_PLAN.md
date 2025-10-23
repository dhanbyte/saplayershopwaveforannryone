# Supplier System Implementation Plan

## Overview
Building a complete supplier management system integrated with the existing Shopwave e-commerce platform.

## Architecture
- **Current Website**: Customer-facing e-commerce (shopwave.com)
- **Supplier Panel**: Supplier dashboard (/supplier routes)
- **Admin Panel**: Admin controls (/admin routes)
- **Database**: Supabase (separate from current data)

## Phase 1: Database Setup ✅
### Tables to Create in Supabase:
```sql
-- Suppliers table
CREATE TABLE suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  name VARCHAR NOT NULL,
  phone VARCHAR,
  business_name VARCHAR,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Products table  
CREATE TABLE supplier_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id UUID REFERENCES suppliers(id),
  name VARCHAR NOT NULL,
  description TEXT,
  price DECIMAL NOT NULL,
  original_price DECIMAL,
  images TEXT[],
  category VARCHAR,
  subcategory VARCHAR,
  stock INTEGER DEFAULT 0,
  sku VARCHAR,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Orders table
CREATE TABLE supplier_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id UUID REFERENCES suppliers(id),
  customer_name VARCHAR NOT NULL,
  customer_email VARCHAR,
  customer_phone VARCHAR,
  total_amount DECIMAL NOT NULL,
  status VARCHAR DEFAULT 'pending',
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Order Items table
CREATE TABLE supplier_order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES supplier_orders(id),
  product_id UUID REFERENCES supplier_products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Phase 2: Core Setup 🔄
### Files to Create:
1. **src/lib/supabase.ts** - Supabase client
2. **src/lib/types/supplier.ts** - TypeScript types
3. **.env.local** - Environment variables

## Phase 3: API Endpoints 🔄
### Authentication APIs:
- `POST /api/supplier/auth/login` - Supplier login
- `POST /api/supplier/auth/register` - Supplier registration
- `POST /api/supplier/auth/logout` - Supplier logout

### Product Management APIs:
- `GET /api/supplier/products` - Get supplier products
- `POST /api/supplier/products` - Add new product
- `PUT /api/supplier/products/[id]` - Update product
- `DELETE /api/supplier/products/[id]` - Delete product

### Order Management APIs:
- `GET /api/supplier/orders` - Get supplier orders
- `PUT /api/supplier/orders/[id]` - Update order status

### Admin APIs:
- `GET /api/admin/suppliers` - Get all suppliers
- `GET /api/admin/products` - Get all products
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/suppliers/[id]/approve` - Approve supplier

## Phase 4: Supplier Dashboard Pages 🔄
### Pages to Create:
1. **src/app/supplier/login/page.tsx** - Login page
2. **src/app/supplier/register/page.tsx** - Registration page
3. **src/app/supplier/dashboard/page.tsx** - Main dashboard
4. **src/app/supplier/products/page.tsx** - Products list
5. **src/app/supplier/products/add/page.tsx** - Add product
6. **src/app/supplier/products/[id]/edit/page.tsx** - Edit product
7. **src/app/supplier/orders/page.tsx** - Orders list
8. **src/app/supplier/profile/page.tsx** - Profile management

## Phase 5: Admin Panel Integration 🔄
### Admin Pages to Create:
1. **src/app/admin/suppliers/page.tsx** - Suppliers management
2. **src/app/admin/products/page.tsx** - All products view
3. **src/app/admin/orders/page.tsx** - All orders view
4. **src/app/admin/analytics/page.tsx** - Analytics dashboard

## Phase 6: Components 🔄
### Shared Components:
1. **src/components/supplier/Layout.tsx** - Supplier layout
2. **src/components/supplier/Sidebar.tsx** - Navigation sidebar
3. **src/components/supplier/ProductCard.tsx** - Product display
4. **src/components/supplier/OrderCard.tsx** - Order display
5. **src/components/admin/SupplierTable.tsx** - Suppliers table

## Phase 7: Integration 🔄
### Current Website Integration:
1. **Product Display**: Show supplier products on main site
2. **Order Creation**: Create orders in supplier system
3. **Admin Dashboard**: Unified admin panel

## Features Breakdown:

### Supplier Features:
- ✅ Registration & Login
- ✅ Product Management (CRUD)
- ✅ Order Management
- ✅ Sales Analytics
- ✅ Profile Management

### Admin Features:
- ✅ Supplier Approval
- ✅ All Products View
- ✅ All Orders Management
- ✅ Revenue Analytics
- ✅ System Settings

### Customer Features (Existing):
- ✅ Browse supplier products
- ✅ Place orders
- ✅ Order tracking

## Technology Stack:
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Custom with Supabase Auth
- **File Upload**: Cloudinary (existing)
- **Styling**: Same as current website

## Timeline:
- **Day 1**: Database + Core Setup + Auth APIs
- **Day 2**: Product Management APIs + Supplier Dashboard
- **Day 3**: Order Management + Admin Panel
- **Day 4**: Integration + Testing
- **Day 5**: UI Polish + Deployment

## Environment Variables Required:
```env
NEXT_PUBLIC_SUPABASE_URL=https://ozisxtrdmqzgvkbuudov.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96aXN4dHJkbXF6Z3ZrYnV1ZG92Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNzg0ODEsImV4cCI6MjA3Njc1NDQ4MX0.p52zxVMvdQua0aO0m4G3EsP7Qtg6mpdjpT9ULk3cKys
```

## Next Steps:
1. Add environment variables to .env.local
2. Create database tables in Supabase
3. Install required packages: `npm install @supabase/supabase-js bcryptjs`
4. Start with core setup and authentication

## Status: 🚀 READY TO START