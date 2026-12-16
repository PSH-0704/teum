import { useSearchParams } from 'react-router-dom'
import useActivities from '../hooks/useActivities'
import ActivityCard from '../components/ActivityCard'
import FilterGroup from '../components/FilterGroup'
import StatusView from '../components/StatusView'

const TIMES = [5, 10, 15, 30].map((n) => ({ value: String(n), label: `${n}분` }))
const PLACES = ['전체', '어디서나', '집', '이동 중', '밖'].map((p) => ({ value: p, label: p }))

export default function Home() {
  const { data, loading, error, retry } = useActivities()
  const [params, setParams] = useSearchParams()
  const time = params.get('time') ?? '30'
  const place = params.get('place') ?? '전체'
  const update = (key, value) => setParams({ time, place, [key]: value }, { replace: true })

  const list = data.filter((a) =>
    a.minutes <= Number(time) &&
    (place === '전체' || a.place === place || a.place === '어디서나'))

  return (
    <>
      <h1>지금 몇 분 비어 있나요?</h1>
      <FilterGroup label="남는 시간" options={TIMES} value={time} onChange={(v) => update('time', v)} />
      <FilterGroup label="있는 곳" options={PLACES} value={place} onChange={(v) => update('place', v)} />
      {loading ? <StatusView message="활동을 불러오는 중이에요." />
        : error ? <StatusView message="활동을 불러오지 못했어요." actionLabel="다시 불러오기" onAction={retry} />
        : list.length === 0 ? <StatusView message="조건에 맞는 활동이 없어요." actionLabel="조건 초기화" onAction={() => setParams({})} />
        : <ul className="grid">{list.map((a) => <ActivityCard key={a.id} activity={a} />)}</ul>}
    </>
  )
}
