import type { ComponentType } from 'react';
import type { useTranslation as useTranslationHook } from 'react-i18next';
import './index.scss';
import { NavBar, FooterBase, Cursor } from './template_components.tsx';
// import './index.scss'

type UseTranslationHook = typeof useTranslationHook;

function Template({useTranslation, element, navbar_friendlink = false}: { useTranslation: UseTranslationHook; element: ComponentType; navbar_friendlink?: boolean }) {
  const Element = element;
  return (
    <>
      <Cursor />
      <NavBar useTranslation={useTranslation} friendlink={navbar_friendlink} />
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
