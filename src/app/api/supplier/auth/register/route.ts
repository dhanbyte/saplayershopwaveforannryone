import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, phone, business_name } = await request.json()

    // Check if supplier already exists
    const { data: existingSupplier } = await supabase
      .from('suppliers')
      .select('id')
      .eq('email', email)
      .single()

    if (existingSupplier) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create supplier
    const { data: supplier, error } = await supabase
      .from('suppliers')
      .insert({
        email,
        password: hashedPassword,
        name,
        phone,
        business_name,
        is_approved: false
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Failed to create account' },
        { status: 500 }
      )
    }

    // Remove password from response
    const { password: _, ...supplierData } = supplier

    return NextResponse.json({
      success: true,
      message: 'Account created successfully. Waiting for approval.',
      supplier: supplierData
    })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}