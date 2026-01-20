import React, { use, useState } from "react";

function UseState() {
  const [count, setCount] = useState(0);
  // const [userdata, setUserdata] = useState({
  //   name: "john methew",
  //   age: 25,
  //  passion: "coading",
  // });
  // console.log(userdata);
  
  function increment() {
    setCount(count + 1);
    console.log(count);
    
  }
  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={increment}
        className="border border-gray-500 p-3 rounded-sm cursor-pointer"
      >
        increment
      </button>
    </div>
  );
}

export default UseState;
