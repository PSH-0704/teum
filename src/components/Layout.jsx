import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

function load() {
  try { return JSON.parse(localStorage.getItem('teum:saved')) ?? [] } catch { return [] }
}

export default function Layout() {
  const [saved, setSaved] = useState(load)
  useEffect(() => { localStorage.setItem('teum:saved', JSON.stringify(saved)) }, [saved])
  const toggle = (id) =>
    setSaved((list) => list.includes(id) ? list.filter((v) => v !== id) : [...list, id])

  return (
    <div className="wrap">
      <header>
        <NavLink to="/" className="logo">틈</NavLink>
        <nav>
          <NavLink to="/" end>찾기</NavLink>
          <NavLink to="/saved">담은 활동 {saved.length}</NavLink>
        </nav>
      </header>
      <main><Outlet context={{ saved, toggle }} /></main>
    </div>
  )
}
