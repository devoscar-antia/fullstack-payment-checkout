import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type CardBrand = 'VISA' | 'MASTERCARD' | 'UNKNOWN'

export interface CardData {
    cardHolder: string
    cardNumber: string
    expiryMonth: string
    expiryYear: string
    cvv: string
    brand: CardBrand
}

export interface DeliveryData {
    fullName: string
    addressLine1: string
    addressLine2?: string
    city: string
    state: string
    postalCode: string
    phone: string
}

export interface ProductItem {
    id: string
    name: string
    description: string
    price: number
    stock: number
}

export interface SummaryCosts {
    productAmount: number
    baseCharge: number
    shippingCost: number
    total: number
}

export interface CheckoutState {
    product: ProductItem | null
    card: CardData | null
    delivery: DeliveryData | null
    summary: SummaryCosts | null
    backendTransactionId?: string
    wompiTransactionId?: string
    status?: 'IDLE' | 'PENDING' | 'APPROVED' | 'DECLINED' | 'ERROR'
}

const initialState: CheckoutState = {
    product: null,
    card: null,
    delivery: null,
    summary: null,
    status: 'IDLE',
}

const checkoutSlice = createSlice({
    name: 'checkout',
    initialState,
    reducers: {
        setProduct(state, action: PayloadAction<ProductItem>) {
            state.product = action.payload
        }
        , setCard(state, action: PayloadAction<CardData>) {
            state.card = action.payload
        }
        , setDelivery(state, action: PayloadAction<DeliveryData>) {
            state.delivery = action.payload
        }
        , setSummary(state, action: PayloadAction<SummaryCosts>) {
            state.summary = action.payload
        }
        , setBackendTransactionId(state, action: PayloadAction<string | undefined>) {
            state.backendTransactionId = action.payload
        }
        , setWompiTransactionId(state, action: PayloadAction<string | undefined>) {
            state.wompiTransactionId = action.payload
        }
        , setStatus(state, action: PayloadAction<CheckoutState['status']>) {
            state.status = action.payload
        }
        , resetCheckout() {
            return initialState
        }
    }
})

export const {
    setProduct,
    setCard,
    setDelivery,
    setSummary,
    setBackendTransactionId,
    setWompiTransactionId,
    setStatus,
    resetCheckout,
} = checkoutSlice.actions

export default checkoutSlice.reducer


