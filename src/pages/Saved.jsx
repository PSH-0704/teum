import { useNavigate, useOutletContext } from 'react-router-dom'
import useActivities from '../hooks/useActivities'
import ActivityCard from '../components/ActivityCard'
import StatusView from '../components/StatusView'

export default function Saved() {
  const { data, loading, error, retry } = useActivities()
  const { saved } = useOutletContext()
  const navigate = useNavigate()
  const list = data.filter((a) => saved.includes(a.id))

  if (loading) return <StatusView message="불러오는 중이에요." />
  if (error) return <StatusView message="불러오지 못했어요." actionLabel="다시 불러오기" onAction={retry} />
  return (
    <>
      <h1>담은 활동</h1>
      {list.length === 0
        ? <StatusView message="아직 담은 활동이 없어요." actionLabel="활동 찾기" onAction={() => navigate('/')} />
        : <ul className="grid">{list.map((a) => <ActivityCard key={a.id} activity={a} />)}</ul>}
    </>
  )
}
