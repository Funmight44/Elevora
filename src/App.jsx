import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'
export default function App() {
  return (
    <>
      <Navbar />
      <div className="page-shell">
        <AppRoutes />
      </div>
      <Footer />
    </>
  )
}
