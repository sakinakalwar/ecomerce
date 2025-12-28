import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Success from './Component/Sucess.jsx';
import Cancel from './Component/Cancel.jsx';
// import Product from './Component/Product.jsx'
import Daraz from './Component/Daraz.jsx'

function App() {
  return (
      <div>
    
    <Routes>
    <Route path='/' element={
    <div> 
      <h1 className='hed'>Ecomerce With Stripe Store</h1>
      <div className='crdminn'> 
        {/* { Product.map((product,index)=>(
          <Product key={index} product={product} />
        ))
        } */}
        {/* <Product/> */}
         <Daraz/> 
      
      </div>
    </div>
    } />
      <Route path='/success' element={<Success />}/>
        <Route path='/cancel' element={<Cancel />}/>
    </Routes>
    
    
    
    
    
    
    
        </div>
  );
}

export default App;
