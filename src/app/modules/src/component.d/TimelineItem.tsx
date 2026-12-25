import "./lib/css/timeline.scss";

interface TimelineProps {
  time: string;
  title: string;
  content: string
}

export default function TimelineItem({ time, title, content }: TimelineProps) {
  return (
    <li className="timeline__item">
      <span className="timeline__time">{time}</span>
      <div className="timeline__body">
        <h4 className="timeline__title">{title}</h4>
        <p className="timeline__desc">{content}</p>
      </div>
    </li>
  )
}
