import Home from '../Components/Home'
import About from '../Components/About'
import Service from '../Components/Service'
import Product from '../Components/Product'
import { Route, Routes } from 'react-router-dom'
import ProductDetails from '../Components/ProductDetails'
import ServiceDetails from '../Components/ServiceDetails'

const Mainroutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/about' element={<About />}></Route>
      <Route path='/service' element={<Service />}>
        <Route path='/service/details' element={<ServiceDetails />}></Route>
      </Route>
      <Route path='/product' element={<Product />}></Route>
      <Route path='/product/details/:name' element={<ProductDetails />}></Route>
    </Routes>
  )
}

export default Mainroutes
