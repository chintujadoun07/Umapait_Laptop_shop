import React, { useEffect } from 'react'
import { Card } from "flowbite-react";
// import { laptopData } from '../services/ModalData';
import { Link, useNavigate } from 'react-router-dom';
import { productDetails} from '../navigation/constant';
 import Api from '../services/Api';
import { useState } from 'react';
const Product = () => {
  const navigate=useNavigate();
  const [laptopsData, setLaptopsData] = useState([]);
   const [loading, setLoading] = useState(true);
  const handeleViewDetails=(id)=>{
    navigate(`/product/${id}`)
  }
  // 🔥 Fetch data using Axios
  
 useEffect(()=>{
  Api.
  get('api/laptops')
  .then((response)=>{
   
    setLaptopsData(response.data.data);
    setLoading(false);
  }).catch((error)=>{
    console.error("Error fetching laptop data:", error);
    setLoading(false);
  })
 },[])

    if (loading) {
    return <p className="text-center text-xl">Loading laptops...</p>;
  }
  
  return (

   <div className='grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4'>
  {laptopsData.map((item) => (
    <Card 
      key={item.id} 
      className="max-w-sm shadow-lg rounded-xl overflow-hidden"
    >
      {/* --- Improved Image Section --- */}
      <div className="h-52 w-full bg-white flex items-center justify-center p-4">
        <img 
          src={item.imgSrc} 
          alt={item.title} 
          className="h-full w-full object-contain"
        />
      </div>

      {/* Title */}

      <Link to={`/product/${item.id}`}>
      <h5 className="mt-3 text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
        {item.title}
      </h5>
      </Link>

      

      {/* Rating */}
      <div className="mb-5 mt-2.5 flex items-center">
        {Array(5).fill(0).map((_, i) => (
          <svg
            key={i}
            className="h-5 w-5 text-yellow-300"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}

        <span className="ml-3 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-200 dark:text-cyan-800">
          {item.rating}
        </span>
      </div>

      {/* Price + Button */}
      <div className="flex items-center justify-between">
        <span className="text-3xl font-bold text-gray-900 dark:text-white">
          ${item.price}
        </span>

        <button 
        onClick={() => handeleViewDetails(item.id)}
        className="rounded-lg bg-cyan-700 px-5 py-2.5 text-sm text-white hover:bg-cyan-800">
        View Detalis
        </button>
      </div>
    </Card>
  ))}
</div>
  

  )
}

export default Product
