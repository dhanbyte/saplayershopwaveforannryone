import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supplierId = request.headers.get('x-supplier-id')
    const { status } = await request.json()
    const orderId = params.id

    if (!supplierId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Verify order belongs to supplier
    const { data: order, error: fetchError } = await supabase
      .from('supplier_orders')
      .select('id')
      .eq('id', orderId)
      .eq('supplier_id', supplierId)
      .single()

    if (fetchError || !order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      )
    }

    // Update order status
    const { data: updatedOrder, error } = await supabase
      .from('supplier_orders')
      .update({ status })
      .eq('id', orderId)
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Failed to update order status' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      order: updatedOrder
    })

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}