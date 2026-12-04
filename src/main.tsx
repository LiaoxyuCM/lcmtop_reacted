import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.scss'
import './i18n'
import Template from './App.tsx'
import Homepage from './app/index.tsx'
import HomepageContent from './app/content.tsx'
import Settings from './app/settings.tsx'
import FriendLinksContent from './app/friendlinks.tsx'
import FourZeroFour from './app/404.tsx'
import ToastPlayground from './app/toast_playground.tsx'
import { Styletest, ComponentsDoc } from './app/styletest.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage />
  },
  {
    path: "/content",
    element: <Template element={HomepageContent} />
  },
  {
    path: "/settings",
    element: <Template element={Settings} />
  },
  {
    path: "/friendlinks",
    element: <Template element={FriendLinksContent} />
  },
  {
    path: "/styletest",
    element: <Template element={Styletest} />
  },
  {
    path: "/styletest/doc/components",
    element: <Template element={ComponentsDoc} />
  },
  {
    path: "/styletest/play/toast",
    element: <Template element={ToastPlayground} />
  },
  {
    path: "*",
    element: <Template element={FourZeroFour} />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
