import React, { useState } from "react";

function ArrayCounter() {
  const [arr, setArr] = useState([])

  function addPlus() {
    setArr(prevArr => [...prevArr, "+"])
    // setArr(prevArr => [...prevArr, prevArr.length + 1])
  }
  function addMinus() {
    setArr(prevArr => [...prevArr, "-"])
  }

return (
  <div>    
    <button onClick={addMinus}>-</button>
    {/* {cart.quantity} 
    {cart.item}  */}
    <button onClick={addPlus}>+</button>
    {arr.toString()}
  </div>
)
}

export default ArrayCounter;