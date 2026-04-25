import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { IncrementQty,DecrementQty, RemoveItem } from '../redux/cartSlice';
const Card2 = ({ name, id, price, image, qty }) => {
  let dispatch = useDispatch()
  return (
    <div className='w-full h-[120px] p-2 shadow-lg flex justify-between  '>
      <div className='w-[60%] h-full  flex  gap-3'>
        <div className='w-[60%] h-full overflow-hidden rounded-lg'>
          <img src={image} alt="" className='object-cover h-full w-[100%] ' /></div>
        <div className='w-[40%] h-full flex flex-col gap-3'>
          <div className='text-gray-500 font-bold text-lg'>{name}</div>
          <div className='w-[100px] h-[50px] bg-slate-400 flex  rounded-lg overflow-hidden shadow-lg border-2 border-green-400 font-bold'>
            <button className='w-[30px] h-full bg-white flex items-center justify-center text-green-400 hover:bg-gray-300' onClick={()=>dispatch(DecrementQty({id}))}>-</button>
            <span className='w-[35px] h-full bg-slate-200 flex items-center justify-center text-green-400 text-xl hover:bg-gray-300'>{qty}</span>
            <button className='w-[35px] h-full bg-white flex items-center justify-center text-green-400 hover:bg-gray-300' onClick={()=>dispatch(IncrementQty({id}))}>+</button>
          </div>
        </div>
      </div>

      <div className='flex flex-col  justify-start items-end gap-8'>
        <span className='text-xl text-green-400 font-semibold'>Rs {price}/-</span>
        <RiDeleteBin6Line className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={() => dispatch(RemoveItem(id))} />

      </div>
    </div>
  )
}

export default Card2
