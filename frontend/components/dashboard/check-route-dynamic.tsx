"use client"

import dynamic from 'next/dynamic'

// Dynamic import of CheckRoute component with SSR disabled to prevent Leaflet SSR issues
const CheckRoute = dynamic(() => import('./check-route'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2"></div>
        <p className="text-gray-600">Memuat peta...</p>
      </div>
    </div>
  )
})

export default CheckRoute
