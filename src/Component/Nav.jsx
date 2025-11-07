import React, { useContext } from 'react'
import { ProductContext } from '../Utiles/Context'
import { Link } from 'react-router-dom';

const Nav = () => {
  const [products] = useContext(ProductContext)
 
  let distinct_category = products && products.reduce((acc,cv) => [...acc,cv.category],[]);
  distinct_category = [...new Set(distinct_category)];
  // console.log(distinct_category);
  
  const color = () => {
    return `rgba(${(Math.random() * 255).toFixed()},
    ${(Math.random() * 255).toFixed()},
    ${(Math.random() * 255).toFixed()})`
  }
  // console.log(color());
  
  return (
    <div>
      <nav className=' flex flex-col items-center pt-5'>
        <a className='px-2 py-1 border rounded text-[10px] border-blue-300 text-blue-400' href="/create">Add New Product</a>
        <hr className='my-2 w-[80%]' />
        <h1 className='text-[10px] font-serif  w-[80%]'>Category Filter</h1>
        <div className='w-[80%] text-[8px] font-serif mt-1'>
           {distinct_category.map((elem,idx)=>(
              
              <Link key={idx} to={`/?category = ${elem}`} className=' mb-1.5 flex items-center'>
                <span style={{backgroundColor:color()}} className='w-[10px] mr-1 h-[10px] rounded-full '></span> 
                {elem}
              </Link>
           ))}
        </div>
      </nav>
    </div>
  )
}

export default Nav
