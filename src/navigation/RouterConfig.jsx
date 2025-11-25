import React from 'react'
import { BrowserRouter as Router,Routes ,Route } from 'react-router-dom'
import {home, productDetails} from './constant'


import Home from '../pages/Home'
import ProductDetaile from '../pages/ProductDetaile'
const RouterConfig = () => {
  return (

      <Router>
        <Routes>
          <Route   path={home}  element={<Home/>} ></Route>
          <Route path={productDetails} element={<ProductDetaile/>}></Route>

        </Routes>
      </Router>
   
  )
}

export default RouterConfig
