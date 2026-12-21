import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<p>Find a place to rent in The Gambia.</p>} />
      </Routes>
    </Layout>
  )
}

export default App
