import React, { useContext, useEffect, useState } from 'react'
import Nav from './Nav'
import { Link, useLocation } from 'react-router-dom'
import { ProductContext } from '../Utiles/Context'
import Loading from './Loading'
import axios from '../Utiles/Axios'


const Home = () => {
  const [products] = useContext(ProductContext)
  const {search} = useLocation();
  const category = decodeURIComponent(search.split("=")[1]);
  console.log(category);
  

  let filteredProducts = products
  const getproductscategory = async () => {
    try {
      const{data} = await axios.get(`/products/category/${category}`)
      // filteredProducts = data
      console.log(data);
      
    } catch (error) {
      console.log(error);
      
    }
  }
  
  useEffect(()=>{
    if(category.length > 0){
      getproductscategory()
    }
  },[category])

  console.log(filteredProducts);
  

  return products ?(
    <>
      <div className='h-full w-[20%] bg-zinc-50'>
        <Nav/>
      </div>
      <div className='w-[80%] overflow-x-hidden overflow-y-auto'>
      <div className='p-5 flex flex-wrap'>
        {products.map((elem,idx)=>(
            <Link key={idx} to={`/detail/${elem.id}`} className='w-[25%] h-[40vh] mr-3 mb-3 card p-3 border shadow rounded flex flex-col justify-center items-center'>  
              <div 
                className='w-full h-[80%] mb-1 bg-contain bg-no-repeat bg-center hover:scale-110'
                  style={{
                    backgroundImage:`url(${elem.image})`
                  }}
                ></div>
                <h1 className='text-[7px] hover:text-blue-500'>{elem.title}</h1>
            </Link>
        ))}
        </div>
      </div>
    </>
  ):(  
    <Loading/>
  )
}

export default Home





