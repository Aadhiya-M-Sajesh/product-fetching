
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Landingpage from './Pages/Landingpage'
import DisplayProduct from './Pages/DisplayProduct'
import ViewProduct from './Pages/ViewProduct'
import PageNotFound from './Pages/PageNotFound'

function App() {
  

  return (
    <>
      <Header/>
      <Routes>
        {/* http://localhost:5174/ */}
        <Route path='/' element={<Landingpage/>}/>
        {/* http://localhost:5174/products */}
        <Route path='/products' element={<DisplayProduct/>}/>
        {/* http://localhost:5174/view/:id    :id means we can view the product id.the id will passed ath thentime of fetching */}
        <Route path='/view/:id' element={<ViewProduct/>}/> 
        {/* page not found */}
        <Route path='/*' element={<PageNotFound/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
