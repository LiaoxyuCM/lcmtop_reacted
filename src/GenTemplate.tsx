import type { ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import Template from '@lcmtop/modules/Template'

export default function GenTemplate({element}: {element: ComponentType}) {
  return (
    <Template
      useTranslation={useTranslation}
      navbar_operations={{
        friendlink: true,
        github: {
          appear: true,
          yourUsername: "LiaoxyuCM"
        }
      }}
      navbar_title={{
        content: "llcm.top",
        link: "/"
      }}
      footer_operations={{
        copyrightContent: `GPLv3 - © LiaoxyuCM Lclimir × FrontMeteor 2024-${new Date().getFullYear()}`
      }}
      element={element}
    />
  )
}
