
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Land from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './user/pages/Dashboard'
import DocDash from './doctor/pages/DocDash'
import Header from './components/Header'
import Footer from './components/Footer'
import Book from './user/pages/Book'
import UProfile from './user/pages/Profile'
import Appointments from './user/pages/Appointments'
import DocApp from './doctor/pages/DocApp'
import Pending from './doctor/pages/Pending'
import Profile from './doctor/pages/Profile'

function App() {

  return (
    <>
    
      <Routes>
        <Route path='/' element={<Land />} />
        <Route path='/reg' element={<Auth register />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/user-dash' element={<Dashboard />} />
        <Route path='/doc-dash' element={<DocDash />} />
        <Route path='/user-book' element={<Book/>} />
        <Route path='/user-profile' element={<UProfile/>} />
        <Route path='/user-appointments' element={<Appointments/>} />
        <Route path='/doc-profile' element={<Profile/>} />

        <Route path='/doc-app' element={<DocApp/>} />
        <Route path='/doc-pend' element={<Pending/>} />



      </Routes>
      <Footer/>
    </>
  )
}

export default App
