import React, { useContext, useState } from 'react'
import Nav from "../components/Nav"
import Card from "../components/Card"
import Categories from '../Category.jsx'
import { food_items } from '../food.js'
import { dataContext } from '../context/UserContext.jsx'
import { ImCross } from "react-icons/im";
import Card2 from '../components/Card2.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
const Home = () => {

  let { category, setCategory, input, showCart, setShowCart } = useContext(dataContext);
  function filter(cat) {
    if (cat === "All") {
      setCategory(food_items);
    }
    else {
      let newList = food_items.filter((item) => (item.food_category === cat));
      setCategory(newList);
    }
  }
  let items = useSelector(state => state.cart) || [];

  let subtotal = items.reduce((total, item) => total +item.qty * item.price, 0);
  let deliveryFee = items.length > 0 ? 20 : 0;
  let taxes = subtotal * 0.5 / 100;
  let total = Math.floor(subtotal + deliveryFee + taxes);

  return (
    <div className='bg-slate-200 w-full  min-h-screen'>
      <Nav></Nav>
      {!input && (<div className='flex  flex-wrap justify-center items-center gap-5'>
        {Categories.map((item) => {
          return <div className='w-[120px] h-[130px] bg-white flex flex-col items-center gap-3 p-5 font-semibold hover:bg-green-100 rounded-md cursor-pointer' onClick={() => filter(item.name)}>{item.image}{item.name}</div>
        })}
      </div>)}

       <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8'>
         {category.length > 1 ? (category.map((item) => (
          <Card
            name={item.food_name}
            image={item.food_image}
            price={item.price}
            id={item.id}
            type={item.food_type} />
        ))): <div     className='text-center  text-2xl text-green-500 font-semibold p-4'>That's not on the menu... yet!!!</div>}
        
      </div>
   \


      <div className={`h-screen  w-full md:w-[40vw]  fixed top-0 right-0 bg-white shadow-xl p-5 transition-all duration-550 overflow-auto ${showCart ? "translate-x-0" : "translate-x-full "}`}>
        <header className='w-[100%] flex justify-between items-center'>
          <span className='text-green-400 text-[18px] font-semibold '>Items</span><ImCross className='text-green-400 text-[18px]  w-[20px] h-[15px] cursor-pointer hover:text-gray-600 ' onClick={() => setShowCart(false)} />
        </header>
        {items.length>0? <>
        <div className='w-full mt-9 flex flex-col gap-4'>
          {items.map((item) => (
            <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty}></Card2>
          ))}
        </div>


        <div className='w-full border-t-2 border-b-2 border-gray-500 mt-7 flex flex-col gap-4 p-4 '>
          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>Subtotal:</span><span className='text-green-400 font-bold text-lg'>Rs {subtotal}/-</span>
          </div>

          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>Delivery Fee:</span><span className='text-green-400 font-bold text-lg'>Rs {deliveryFee}/-</span>
          </div>
          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>Taxes:</span><span className='text-green-400 font-bold text-lg'>Rs {taxes}/-</span>
          </div>

        </div>
        <div className='w-full flex justify-between items-center p-4 '>
          <span className=' text-gray-600 font-semibold text-xl'>Total:</span><span className='text-green-400 font-bold  text-xl '>Rs {total}/-</span>
        </div>
        <button className='w-[100%] h-[40px] m-3 text-white p-4 bg-green-400 rounded-lg flex items-center justify-center font- bold hover:bg-green-600 transition-all ' onClick={()=>toast.success("Order Placed...")}>Place Order</button>
        </>: 
        <div className='text-center  text-2xl text-green-500 font-semibold p-4'>Your cart is empty, Looks like you haven't made your choice yet!!</div> }
        
      </div>




    </div>
  )
}

export default Home
