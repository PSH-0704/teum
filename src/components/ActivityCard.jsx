import { Link, useOutletContext } from 'react-router-dom'

export default function ActivityCard({ activity }) {
  const { saved, toggle } = useOutletContext()
  const { id, title, minutes, place, desc } = activity
  const isSaved = saved.includes(id)
  return (
    <li className="card">
      <div className="bar" style={{ width: `${(minutes / 30) * 100}%` }} />
      <h2><Link to={`/activity/${id}`}>{title}</Link></h2>
      <p>{minutes}분, {place}</p>
      <p>{desc}</p>
      <button aria-pressed={isSaved} onClick={() => toggle(id)}>
        {isSaved ? '담기 취소' : '담기'}
      </button>
    </li>
  )
}
