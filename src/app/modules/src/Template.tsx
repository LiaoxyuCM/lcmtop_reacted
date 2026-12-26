import type { ComponentType } from 'react';
import type { useTranslation as useTranslationHook } from 'react-i18next';
import './index.scss';
import { NavBar, FooterBase, Cursor } from './template_components.tsx';
import type { OperationProps, TitleProps } from './template_component.d/NavBar.tsx';

type UseTranslationHook = typeof useTranslationHook;

function Template(
  {
    useTranslation,
    element,
    footer_operations = {copyrightContent: "© Anonymous"},
    navbar_title = {},
    navbar_operations = {friendlink: false, github: {appear: false}}
  }:
  {
    useTranslation: UseTranslationHook;
    element: ComponentType;
    footer_operations?: {copyrightContent?: string};
    navbar_title?: TitleProps;
    navbar_operations?: OperationProps
  }
) {
  const Element = element;
  return (
    <>
      <Cursor />
      <NavBar useTranslation={useTranslation} operations={navbar_operations} title={navbar_title} />
      <div className="mainpare">
        <main>
          <Element />
        </main>
        <footer>
          <FooterBase copyrightContent={footer_operations.copyrightContent ?? "© Anonymous"} />
        </footer>
      </div>
    </>
  )
}

export default Template
