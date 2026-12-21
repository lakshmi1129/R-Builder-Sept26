
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Info1 from './pages/Info1'
import Pnf from './pages/Pnf'
import Resume from './pages/Resume'
import Saved from './pages/Saved'
import View from './pages/View'
import Downloads from './pages/Downloads'
import Header from './components/Header'
import Footer from './components/Footer'
import { ToastContainer, toast } from 'react-toastify';





function App() {

  return (
    <>
      <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/resume' element={<Resume/>}/>
          <Route path='/resume-details' element={<Info1/>}/>
          <Route path='/all-resumes' element={<Saved/>}/>
          <Route path='/resumes/:id' element={<View/>}/>
          <Route path='/downloads' element={<Downloads/>}/>
          <Route path='/*' element={<Pnf/>}/>
        </Routes>
      <Footer/>
       <ToastContainer position='top-right' theme='colored' autoClose={2000}/>
   </>
  )
}

export default App
