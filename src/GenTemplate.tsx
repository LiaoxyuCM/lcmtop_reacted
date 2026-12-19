import type { ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import Template from '@lcmtop/modules/Template'

export default function GenTemplate({element}: {element: ComponentType}) {
  return (
    <Template
      useTranslation={useTranslation}
      navbar_friendlink={true}
      element={element}
    />
  )
}
