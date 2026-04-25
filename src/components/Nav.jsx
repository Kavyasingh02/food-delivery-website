import React, { useContext, useEffect } from 'react'
import { IoFastFood } from "react-icons/io5";
import { IoSearchSharp } from "react-icons/io5";
import { HiSearch } from "react-icons/hi";
import { FaSearch } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';


const Nav = () => {
  let {input,setInput, category, setCategory ,showCart,setShowCart}=useContext(dataContext);

  useEffect(()=>{
    let newList=food_items.filter((item)=>item.food_name.includes(input)|| item.food_name.toLowerCase().includes(input))
    setCategory(newList)
  },[input]);
  let items=useSelector(state=>state.cart);
  console.log(items);
  

  return (
    <div className='w-full h-[100px] flex justify-between items-center px-8 '>
        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl' >
            <IoFastFood  className='w-[30px] h-[30px] text-green-500'/>
        </div>

          <form className='w-[60%] flex items-center bg-white rounded-md px-4 py-3 shadow-md gap-5' onSubmit={(e)=>e.preventDefault()}>
           <FaSearch   className='pointer-events-none text-green-500 h-[30px]'/>
            <input type="text"  placeholder='Search items' className='w-[100%] outline-none text-[18px]' onChange={(e)=>setInput(e.target.value)} value={input}/>
        </form>


     <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer' onClick={()=>setShowCart(true)}>
    
        <span className='absolute top-1 right-1 w-[22px] h-[22px] flex items-center justify-center text-white bg-green-400 rounded-full text-[12px] font-bold'>
  {items.length}
</span>
        <FiShoppingBag className='w-[30px] h-[30px] text-green-500 '/></div>

    </div>
  )
}

export default Nav
