import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Detail from './pages/Detail'
import Saved from './pages/Saved'
import StatusView from './components/StatusView'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="activity/:id" element={<Detail />} />
        <Route path="saved" element={<Saved />} />
        <Route path="*" element={<StatusView message="없는 페이지예요." />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
