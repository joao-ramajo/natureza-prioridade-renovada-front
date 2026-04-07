import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { GuestRoute } from '@/auth/components/GuestRoute'
import { ProtectedRoute } from '@/auth/components/ProtectedRoute'
import { LoginPage } from '@/auth/pages/LoginPage'
import { CollectionPointDetailsPage } from '@/collection-points/pages/CollectionPointDetailsPage'
import { CreateCollectionPointPage } from '@/collection-points/pages/CreateCollectionPointPage'
import { HomePage } from '@/collection-points/pages/HomePage'
import { AppLayout } from '@/shared/layouts/AppLayout'

const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
    ],
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'collection-points/:collectionPointId',
        element: <CollectionPointDetailsPage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'collection-points/new',
            element: <CreateCollectionPointPage />,
          },
        ],
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
