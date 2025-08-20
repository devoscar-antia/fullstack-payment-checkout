import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import type { RootState } from '../store'
import { setBackendTransactionId, setStatus } from '../store/slices/checkoutSlice'
import type { SummaryCosts } from '../store/slices/checkoutSlice'

const BASE_CHARGE = 500
const SHIPPING_COST = 1500

export default function SummaryPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { product, card, delivery } = useSelector((s: RootState) => s.checkout)

  const summary: SummaryCosts | null = useMemo(() => {
    if (!product) return null
    const productAmount = product.price
    const baseCharge = BASE_CHARGE
    const shippingCost = SHIPPING_COST
    const total = productAmount + baseCharge + shippingCost
    return { productAmount, baseCharge, shippingCost, total }
  }, [product])

  if (!product || !card || !delivery || !summary) {
    return (
      <div className="p-4">Missing data. <Link className="text-blue-600" to="/">Go back</Link></div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-4 py-6 space-y-6">
        <h1 className="text-xl font-semibold">Summary</h1>
        <div className="rounded border p-4 space-y-2 text-sm">
          <div className="flex justify-between"><span>Product</span><span>${(summary.productAmount / 100).toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Base charge</span><span>${(summary.baseCharge / 100).toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>${(summary.shippingCost / 100).toFixed(2)}</span></div>
          <div className="flex justify-between font-medium"><span>Total</span><span>${(summary.total / 100).toFixed(2)}</span></div>
        </div>

        <div className="fixed inset-x-0 bottom-0 w-full bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
          <div className="mx-auto max-w-md p-4">
            <button
              onClick={async () => {
                const pending = await axios.post('/api/transactions', {
                  productId: product.id,
                  amount: summary.total,
                  delivery,
                })
                const txId = pending.data.id as string
                dispatch(setBackendTransactionId(txId))
                dispatch(setStatus('PENDING'))
                // Completar el pago (el gateway mock aprueba)
                await axios.post(`/api/transactions/${txId}/complete`, { cardToken: 'dummy-token' })
                navigate('/status', { replace: true })
              }}
              className="block w-full rounded-md bg-black py-3 text-center text-white disabled:opacity-50"
            >
              Pagar
            </button>
            <div className="mt-2 text-center text-xs text-gray-500">
              <Link to="/checkout" className="underline">Back</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


