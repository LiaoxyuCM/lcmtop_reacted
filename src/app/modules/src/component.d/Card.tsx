import type { ReactNode } from 'react';
import type BaseCardProps from "./lib/BaseCardProps";
import "./lib/css/cards.scss";

interface CardProps extends BaseCardProps {
  iconAttach?: ReactNode;
  visible?: boolean;
}

export default function Card({ title, iconAttach, content, link, visible = true, targetblank = false }: CardProps) {
  return (
    <a
      href={link || "#"}
      onClick={
        link ?
          void 0 :
          (e) => { e.preventDefault() }
      }
      target={targetblank ? "_blank" : ""}
      style={{ display: visible ? "block" : "none" }}
    >
      <div className="card">
        <h3>{title}{iconAttach}</h3>
        <p className="description">
          {content}
        </p>
      </div>
    </a>
  )
}
