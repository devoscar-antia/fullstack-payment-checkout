import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import type { RootState } from '../store'
import { setCard, setDelivery } from '../store/slices/checkoutSlice'
import type { CardBrand, CardData, DeliveryData } from '../store/slices/checkoutSlice'

const luhnCheck = (num: string) => {
  const sanitized = num.replace(/\D/g, '')
  let sum = 0
  let shouldDouble = false
  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized.charAt(i), 10)
    if (shouldDouble) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    shouldDouble = !shouldDouble
  }
  return sum % 10 === 0
}

function detectBrand(number: string): CardBrand {
  const n = number.replace(/\s+/g, '')
  if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(n)) return 'VISA'
  if (/^(5[1-5][0-9]{14})$/.test(n)) return 'MASTERCARD'
  return 'UNKNOWN'
}

const cardSchema = z.object({
  cardHolder: z.string().min(3),
  cardNumber: z.string().refine(luhnCheck, 'Invalid card'),
  expiryMonth: z.string().regex(/^(0[1-9]|1[0-2])$/),
  expiryYear: z.string().regex(/^\d{2}$/),
  cvv: z.string().regex(/^\d{3,4}$/),
  brand: z.enum(['VISA', 'MASTERCARD', 'UNKNOWN']),
})

const deliverySchema = z.object({
  fullName: z.string().min(3),
  addressLine1: z.string().min(3),
  addressLine2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  postalCode: z.string().min(3),
  phone: z.string().min(7),
})

export default function CardAndDeliveryPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const product = useSelector((s: RootState) => s.checkout.product)

  const [card, setCardLocal] = useState<CardData>({
    cardHolder: '', cardNumber: '', expiryMonth: '', expiryYear: '', cvv: '', brand: 'UNKNOWN'
  })
  const [delivery, setDeliveryLocal] = useState<DeliveryData>({
    fullName: '', addressLine1: '', city: '', state: '', postalCode: '', phone: ''
  })
  const [error, setError] = useState<string | null>(null)

  const isValid = useMemo(() => {
    try {
      cardSchema.parse(card)
      deliverySchema.parse(delivery)
      return true
    } catch {
      return false
    }
  }, [card, delivery])

  if (!product) {
    return (
      <div className="p-4">No product selected. <Link className="text-blue-600" to="/">Go back</Link></div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-4 py-6 space-y-6">
        <h1 className="text-xl font-semibold">Payment & Delivery</h1>

        <section className="space-y-2">
          <h2 className="text-sm font-medium text-gray-600">Card</h2>
          <input className="w-full rounded border p-3" placeholder="Card holder"
            value={card.cardHolder} onChange={e => setCardLocal({ ...card, cardHolder: e.target.value })} />
          <input className="w-full rounded border p-3" placeholder="Card number" inputMode="numeric"
            value={card.cardNumber}
            onChange={e => {
              const value = e.target.value.replace(/[^\d\s]/g, '')
              const brand = detectBrand(value)
              setCardLocal({ ...card, cardNumber: value, brand })
            }} />
          <div className="flex gap-2">
            <input className="w-1/2 rounded border p-3" placeholder="MM" maxLength={2}
              value={card.expiryMonth} onChange={e => setCardLocal({ ...card, expiryMonth: e.target.value })} />
            <input className="w-1/2 rounded border p-3" placeholder="YY" maxLength={2}
              value={card.expiryYear} onChange={e => setCardLocal({ ...card, expiryYear: e.target.value })} />
            <input className="w-1/2 rounded border p-3" placeholder="CVV" maxLength={4}
              value={card.cvv} onChange={e => setCardLocal({ ...card, cvv: e.target.value })} />
          </div>
          <div className="text-xs text-gray-500">Detected: {card.brand}</div>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-medium text-gray-600">Delivery</h2>
          <input className="w-full rounded border p-3" placeholder="Full name"
            value={delivery.fullName} onChange={e => setDeliveryLocal({ ...delivery, fullName: e.target.value })} />
          <input className="w-full rounded border p-3" placeholder="Address line 1"
            value={delivery.addressLine1} onChange={e => setDeliveryLocal({ ...delivery, addressLine1: e.target.value })} />
          <input className="w-full rounded border p-3" placeholder="Address line 2"
            value={delivery.addressLine2 ?? ''} onChange={e => setDeliveryLocal({ ...delivery, addressLine2: e.target.value })} />
          <div className="flex gap-2">
            <input className="w-1/2 rounded border p-3" placeholder="City"
              value={delivery.city} onChange={e => setDeliveryLocal({ ...delivery, city: e.target.value })} />
            <input className="w-1/2 rounded border p-3" placeholder="State"
              value={delivery.state} onChange={e => setDeliveryLocal({ ...delivery, state: e.target.value })} />
          </div>
          <div className="flex gap-2">
            <input className="w-1/2 rounded border p-3" placeholder="Postal code"
              value={delivery.postalCode} onChange={e => setDeliveryLocal({ ...delivery, postalCode: e.target.value })} />
            <input className="w-1/2 rounded border p-3" placeholder="Phone"
              value={delivery.phone} onChange={e => setDeliveryLocal({ ...delivery, phone: e.target.value })} />
          </div>
        </section>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div className="fixed inset-x-0 bottom-0 w-full bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
          <div className="mx-auto max-w-md p-4">
            <button
              disabled={!isValid}
              onClick={() => {
                try {
                  const validCard = cardSchema.parse(card)
                  const validDelivery = deliverySchema.parse(delivery)
                  dispatch(setCard(validCard))
                  dispatch(setDelivery(validDelivery))
                  navigate('/summary')
                } catch (e: any) {
                  setError(e?.errors?.[0]?.message || 'Please check the form')
                }
              }}
              className="block w-full rounded-md bg-black py-3 text-center text-white disabled:opacity-50"
            >
              Continue
            </button>
            <div className="mt-2 text-center text-xs text-gray-500">
              <Link to="/" className="underline">Back to product</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


