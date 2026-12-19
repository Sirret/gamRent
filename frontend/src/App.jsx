import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4">
        <h1 className="text-xl font-bold text-blue-600">GamRent</h1>
      </header>
      <main className="p-4">
        <Routes>
          <Route path="/" element={<p>Find a place to rent in The Gambia.</p>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
