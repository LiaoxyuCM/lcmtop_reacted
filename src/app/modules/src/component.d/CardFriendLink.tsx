import type BaseCardProps from "./lib/BaseCardProps";
import "./lib/css/cards.scss";

interface CardFriendLinkProps extends BaseCardProps {
  imagesrc: string
}

export default function CardFriendLink({ title, content, link, imagesrc, targetblank = true }: CardFriendLinkProps) {
  return (
    <a
      href={link ? link : "#"}
      onClick={
        link ?
          void 0 :
          (e) => { e.preventDefault() }
      }
      target={targetblank ? "_blank" : ""}
    >
      <div className="card">
        <img src={imagesrc} style={{ width: 40 + 'px', height: 40 + 'px', marginRight: 3 + 'px' }}></img>
        <div>
          <h3>{title}</h3>
          <p className="description">
            {content}
          </p>
        </div>
      </div>
    </a>
  )
}
