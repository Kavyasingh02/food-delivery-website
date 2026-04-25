import React from 'react'
import { LuLeaf } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import {useDispatch} from "react-redux"
import { AddItem } from '../redux/cartSlice';
import { toast } from "react-toastify";


const Card = ({name, image, id, price, type}) => {
  let dispatch=useDispatch();
  return (
    <div className='w-[280px] h-[300px] bg-white p-3 rounded-lg flex flex-col gap-2 shadow-lg hover:border-2 border-green-300 cursor-pointer'>
      <div className='w-[100%] h-[50%] overflow-hidden rounded-lg '>
<img src={image} alt={name}  className=' w-full h-full object-cover'/>
      </div>

      <div className='text-lg font-semibold'>
  {name}
      </div>

      <div className='w-full flex justify-between items-center'>
   <div className='text-lg text-green-500 font-bold'> Rs {price}/-</div>
   <div className='flex justify-center items-center gap-2 text-green-500  text-lg font-semibold'>{type=='veg'?<LuLeaf />:<GiChickenOven />}
    <span>{type}</span></div>
      </div>

        <button className='w-full h-[40px] text-white p-4 bg-green-400 rounded-lg flex items-center justify-center font-bold hover:bg-green-600 transition-all ' onClick={()=>{dispatch(AddItem({id:id, name:name,price:price,image:image,qty:1})); toast.success(`${name} Added`)}}  >Add</button>

    </div>
  )
}

export default Card
