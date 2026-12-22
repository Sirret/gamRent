import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

// navbar on top, footer at the bottom, the page fills the space between
// the map page instead fills exactly the screen under the navbar, with no footer
function Layout({ children }) {
  const fullScreen = useLocation().pathname === '/map'

  return (
    <div className={`flex flex-col ${fullScreen ? 'h-dvh' : 'min-h-dvh'}`}>
      <Navbar />
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
      {!fullScreen && <Footer />}
    </div>
  )
}

export default Layout
