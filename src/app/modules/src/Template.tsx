import type { ComponentType } from 'react';
import type { useTranslation as useTranslationHook } from 'react-i18next';
import './index.scss';
import { NavBar, FooterBase, Cursor } from './template_components.tsx';
import type { OperationProps } from './template_component.d/NavBar.tsx';
// import './index.scss'

type UseTranslationHook = typeof useTranslationHook;

function Template({useTranslation, element, navbar_operations = {friendlink: false, github: false}}: { useTranslation: UseTranslationHook; element: ComponentType; navbar_operations?: OperationProps }) {
  const Element = element;
  return (
    <>
      <Cursor />
      <NavBar useTranslation={useTranslation} operations={navbar_operations} />
      <div className="mainpare">
        <main>
          <Element />
        </main>
        <footer>
          <FooterBase />
        </footer>
      </div>
    </>
  )
}

export default Template
