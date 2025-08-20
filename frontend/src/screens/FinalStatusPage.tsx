import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import type { RootState } from '../store'
import { resetCheckout, setStatus } from '../store/slices/checkoutSlice'

export default function FinalStatusPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { backendTransactionId, status } = useSelector((s: RootState) => s.checkout)
  const [message, setMessage] = useState('Processing payment...')

  useEffect(() => {
    let timer: any
    async function poll() {
      if (!backendTransactionId) return
      try {
        const res = await axios.get(`/api/transactions/${backendTransactionId}`)
        const st = res.data.status as 'PENDING' | 'APPROVED' | 'DECLINED' | 'ERROR'
        dispatch(setStatus(st))
        if (st === 'PENDING') {
          timer = setTimeout(poll, 1500)
        } else {
          setMessage(st === 'APPROVED' ? 'Payment approved!' : st === 'DECLINED' ? 'Payment declined' : 'Payment error')
        }
      } catch {
        setMessage('Payment error')
        dispatch(setStatus('ERROR'))
      }
    }
    poll()
    return () => clearTimeout(timer)
  }, [backendTransactionId, dispatch])

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-4 py-6 space-y-6">
        <h1 className="text-xl font-semibold">Final status</h1>
        <div className="rounded border p-4 text-center">
          <div className="text-sm text-gray-700">{message}</div>
        </div>
        {status !== 'PENDING' && (
          <div className="space-y-3">
            <Link to="/" className="block w-full rounded-md bg-black py-3 text-center text-white"
              onClick={() => dispatch(resetCheckout())}
            >
              Back to product
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}


