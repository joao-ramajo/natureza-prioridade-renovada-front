import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { CollectionPointDetailsPage } from '@/collection-points/pages/CollectionPointDetailsPage'
import { CreateCollectionPointPage } from '@/collection-points/pages/CreateCollectionPointPage'
import { HomePage } from '@/collection-points/pages/HomePage'
import { AppLayout } from '@/shared/layouts/AppLayout'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'collection-points/new',
        element: <CreateCollectionPointPage />,
      },
      {
        path: 'collection-points/:collectionPointId',
        element: <CollectionPointDetailsPage />,
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
