import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './i18n';
import Homepage from './app/index.tsx'
import FriendLinksContent from './app/friendlinks.tsx'
import FourZeroFour from './app/404.tsx'
import ToastPlayground from './app/toast_playground.tsx'
import { Styletest, ComponentsDoc } from './app/styletest.tsx'
import GenTemplate from './GenTemplate.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage />
  },
  {
    path: "/friendlinks",
    element: <GenTemplate element={FriendLinksContent} />
  },
  {
    path: "/styletest",
    element: <GenTemplate element={Styletest} />
  },
  {
    path: "/styletest/doc/components",
    element: <GenTemplate element={ComponentsDoc} />
  },
  {
    path: "/styletest/play/toast",
    element: <GenTemplate element={ToastPlayground} />
  },
  {
    path: "*",
    element: <GenTemplate element={FourZeroFour} />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
