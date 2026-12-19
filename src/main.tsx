import { StrictMode, type ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.scss'
import './i18n'
import Template from '@lcmtop/modules/Template'
import Homepage from './app/index.tsx'
import FriendLinksContent from './app/friendlinks.tsx'
import FourZeroFour from './app/404.tsx'
import ToastPlayground from './app/toast_playground.tsx'
import { Styletest, ComponentsDoc } from './app/styletest.tsx'

function GenTemplate(element: ComponentType) {
  return (
    <Template
      useTranslation={useTranslation}
      navbar_friendlink={true}
      element={element}
    />
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage />
  },
  {
    path: "/friendlinks",
    element: GenTemplate(FriendLinksContent)
  },
  {
    path: "/styletest",
    element: GenTemplate(Styletest)
  },
  {
    path: "/styletest/doc/components",
    element: GenTemplate(ComponentsDoc)
  },
  {
    path: "/styletest/play/toast",
    element: GenTemplate(ToastPlayground)
  },
  {
    path: "*",
    element: GenTemplate(FourZeroFour)
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
