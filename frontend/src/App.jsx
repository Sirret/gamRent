import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import RequireAuth from './components/RequireAuth'
import Home from './pages/Home'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import MapPage from './pages/MapPage'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import ListingForm from './pages/ListingForm'
import Dashboard from './pages/Dashboard'
import MyInquiries from './pages/MyInquiries'
import InquiryDetail from './pages/InquiryDetail'
import Admin from './pages/Admin'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/listings/:id" element={<ListingDetail />} />
        <Route path="/listings/new" element={<RequireAuth roles={['landlord']}><ListingForm key="new" /></RequireAuth>} />
        <Route path="/listings/:id/edit" element={<RequireAuth roles={['landlord']}><ListingForm key="edit" /></RequireAuth>} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/dashboard" element={<RequireAuth roles={['landlord']}><Dashboard /></RequireAuth>} />
        <Route path="/my-inquiries" element={<RequireAuth roles={['renter']}><MyInquiries /></RequireAuth>} />
        <Route path="/inquiries/:id" element={<RequireAuth roles={['renter', 'landlord']}><InquiryDetail /></RequireAuth>} />
        <Route path="/admin" element={<RequireAuth roles={['admin']}><Admin /></RequireAuth>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
