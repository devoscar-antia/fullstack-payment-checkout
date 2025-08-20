import { createBrowserRouter } from 'react-router-dom'
import ProductPage from './screens/ProductPage'
import CardAndDeliveryPage from './screens/CardAndDeliveryPage'
import SummaryPage from './screens/SummaryPage'
import FinalStatusPage from './screens/FinalStatusPage'

export const router = createBrowserRouter([
  { path: '/', element: <ProductPage /> },
  { path: '/checkout', element: <CardAndDeliveryPage /> },
  { path: '/summary', element: <SummaryPage /> },
  { path: '/status', element: <FinalStatusPage /> },
])


