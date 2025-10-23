import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Get supplier from database
    const { data: supplier, error } = await supabase
      .from('suppliers')
      .select('*')
      .eq('email', email)
      .single()

    if (error || !supplier) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, supplier.password)
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Check if approved
    if (!supplier.is_approved) {
      return NextResponse.json(
        { error: 'Account not approved yet' },
        { status: 403 }
      )
    }

    // Remove password from response
    const { password: _, ...supplierData } = supplier

    return NextResponse.json({
      success: true,
      supplier: supplierData
    })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}