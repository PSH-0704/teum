import { useState } from 'react'
import { useParams, useOutletContext, Link } from 'react-router-dom'
import useActivities from '../hooks/useActivities'
import StatusView from '../components/StatusView'

export default function Detail() {
  const { id } = useParams()
  const { data, loading, error, retry } = useActivities()
  const { saved, toggle } = useOutletContext()
  const [done, setDone] = useState([])

  if (loading) return <StatusView message="불러오는 중이에요." />
  if (error) return <StatusView message="불러오지 못했어요." actionLabel="다시 불러오기" onAction={retry} />
  const item = data.find((a) => a.id === id)
  if (!item) return <StatusView message="없는 활동이에요." />

  const check = (i) => setDone((d) => d.includes(i) ? d.filter((v) => v !== i) : [...d, i])

  return (
    <article>
      <Link to="/">목록으로</Link>
      <h1>{item.title}</h1>
      <p>{item.minutes}분, {item.place}</p>
      {item.steps.map((step, i) => (
        <label key={step} className="step">
          <input type="checkbox" checked={done.includes(i)} onChange={() => check(i)} /> {step}
        </label>
      ))}
      <p aria-live="polite">{done.length === item.steps.length ? '다 했어요. 틈을 잘 썼네요!' : `${done.length}/${item.steps.length} 완료`}</p>
      <button onClick={() => toggle(id)}>{saved.includes(id) ? '담기 취소' : '담기'}</button>
    </article>
  )
}
