import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { is_approved } = await request.json()
    const supplierId = params.id

    const { data: supplier, error } = await supabase
      .from('suppliers')
      .update({ is_approved })
      .eq('id', supplierId)
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Failed to update supplier status' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      supplier
    })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}