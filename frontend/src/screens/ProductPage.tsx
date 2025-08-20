import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import type { RootState } from '../store'
import { setProduct } from '../store/slices/checkoutSlice'
import type { ProductItem } from '../store/slices/checkoutSlice'

export default function ProductPage() {
  const dispatch = useDispatch()
  const product = useSelector((s: RootState) => s.checkout.product)

  useEffect(() => {
    if (!product) {
      const mock: ProductItem = {
        id: 'sku-001',
        name: 'Headphones Pro',
        description: 'Noise-cancelling over-ear headphones',
        price: 199_00,
        stock: 7,
      }
      dispatch(setProduct(mock))
    }
  }, [dispatch, product])

  if (!product) return null

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-4 py-6">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="text-gray-600 text-sm">{product.description}</p>
        </header>

        <div className="rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium">${(product.price / 100).toFixed(2)}</span>
            <span className="text-sm text-gray-500">Stock: {product.stock}</span>
          </div>
        </div>

        <div className="fixed inset-x-0 bottom-0 w-full bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
          <div className="mx-auto max-w-md p-4">
            <Link to="/checkout" className="block w-full rounded-md bg-black py-3 text-center text-white">
              Pay with credit card
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}


