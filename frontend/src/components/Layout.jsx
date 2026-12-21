import Navbar from './Navbar'
import Footer from './Footer'

// navbar on top, footer at the bottom, the page fills the space between
function Layout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
