
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import './App.css'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'

function App() {


  return (
    <>
    <nav>
      <Link to='/'>ShopSphere</Link>|<Link to='/cart'>Cart</Link>
    </nav>
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/product/:id' element={ <ProductDetails/>}/>
        <Route path='/cart' element={<Cart/>}/>
    </Routes>
      
    </>
  )
}

export default App
