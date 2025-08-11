import { Outlet } from 'react-router-dom'
import './App.css'
import Nav from './Components/Nav'
import Footer from './Components/Footer'

function App() {

  return (
    <>
      <Nav />
      <Outlet></Outlet>
      <Footer />

    </>
  )
}


export default App


