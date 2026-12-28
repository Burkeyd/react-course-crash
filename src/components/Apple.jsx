import React, { useState } from "react";


function Apples() {
  const [cart, setCart] = useState({item: " Apple", quantity: 0});

  function addApple() {
    // 1. Use a callback to get the previous value
    // 2. Spread out all the properties of the prev state
    // Only change the properties that you need to change
    setCart(prevCart => ({ ...prevCart, quantity: prevCart.quantity+ 1 }))
  }
  function removeApple() {
    setCart(prevCart => ({ ...prevCart, quantity: prevCart.quantity - 1 }))
  }

return (
  <div>    
    <button onClick={removeApple}>-</button>
    {cart.quantity} 
    {cart.item} 
    <button onClick={addApple}>+</button>
  </div>
)
}

export default Apples;