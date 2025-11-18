
import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom'
import './App.css';
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'
import ServiceDetails from './pages/ServiceDetails'
import MainLayout from './layouts/MainLayout'
import ApiData from './pages/ApiData';

const App = () => {
  return (
    <Router>
      

      <Routes>
        
        <Route element={<MainLayout/>}>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/services/' element={<Services />} />
          <Route path='/apidata' element={<ApiData />} />
          <Route path='/services/:id' element={<Services />} />
          <Route path='/servicedetails/:slug' element={<ServiceDetails />} />
          <Route path='/contact' element={<Contact />} />
        </Route>
          
      </Routes>
    </Router>

  )
}

export default App