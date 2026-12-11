import { useCallback, useState } from 'react'
import './App.css'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import FloatingIcons from './components/FloatingIcons'
import Chat from './components/Chat'
import Home from './pages/Home'
import { useGlobalFx } from './utils/hooks'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [chat, setChat] = useState({ open: false, seed: '', id: 0 })
  const done = useCallback(() => setLoading(false), [])
  const openChat = useCallback((seed = '') => setChat((c) => ({ open: true, seed, id: c.id + 1 })), [])
  useGlobalFx()

  return (
    <>
      <div className="bg-blobs" aria-hidden="true"><i /><i /><i /></div>
      <FloatingIcons />
      {loading && <Loader onDone={done} />}
      {!loading && (
        <>
          <Navbar />
          <Home openChat={openChat} />
          <Chat chat={chat} setChat={setChat} />
        </>
      )}
    </>
  )
}
