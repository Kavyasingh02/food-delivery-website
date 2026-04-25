import React, { use, useState } from 'react'
import { createContext } from "react";
import { food_items } from '../food';

export const dataContext=createContext();

const UserContext = ({children}) => {
  let [input,setInput]=useState("");
    let [category, setCategory]=useState(food_items);
   let [showCart, setShowCart]=useState(false);
  let data={
input, setInput, category,setCategory, showCart, setShowCart
  }
  return (
    <dataContext.Provider value={data}>
      {children}
      </dataContext.Provider>
      
  )
}

export default UserContext
