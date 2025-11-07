import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductContext } from '../Utiles/Context'
import axios from '../Utiles/Axios'
import Loading from './Loading'

const Detail = () => {
  const[products,setProducts] = useState(null)
  const {id} = useParams();
  // console.log(id);
  
  const getsingleproducts = async () => {
    try {
      const {data} = await axios.get(`/products/${id}`)
      console.log(data);
      setProducts(data)
    } catch (error) {
      console.log(error);
      
    }
  }
  useEffect(()=>{
    getsingleproducts()
  },[])

  return ( products ?
    <div className='w-[80%] h-screen bg-amber-10 m-auto p-[10%] flex justify-between'>
      <div className='flex gap-10'>
        <div className='w-[35%]'>
          <img className='h-[50vh] w-[50vh] object-contain ' src={`${products.image}`} alt="" />
        </div>
        <div className='w-[45%]'>
          <h1 className='text-[9px] mb-1 font-serif '>Title:{products.title}</h1>
          <h4 className='text-[8px] mb-1 font-serif text-zinc-400'>Category:{products.category}</h4>
          <h3 className='text-[10px] mb-1 font-mono text-red-500'>Price:${products.price}</h3>
          <p className='text-[7px] mb-1 font-serif text-zinc-600'>Description:{products.description}</p>
          <Link className='px-3 py-1 border text-[10px] font-serif rounded  border-blue-400 mr-4 text-blue-300'>Edit</Link>
          <Link className='px-3 py-1 border text-[10px] font-serif rounded border-red-400 text-red-300'>Delete</Link>
        </div>
      </div>
    </div>:<Loading/>
  )
}

export default Detail
