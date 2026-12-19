import { Route, Routes } from 'react-router-dom'
import './App.css'
import About from './components/pages/About'
import Home from './components/pages/Home'
import Rootlayout from './components/layouts/Rootlayout'
import Product from './components/pages/Product'

function App() {


  return (
   <>
    
    <Routes>
    
    <Route path='/' element={<Rootlayout/>}>
     <Route index element={<Home/>}/>
     <Route path='/about' element={<About/>}/>
     <Route path='/product' element={<Product/>}/>
    </Route>

    </Routes>
   
   </>
  )
}

export default App
