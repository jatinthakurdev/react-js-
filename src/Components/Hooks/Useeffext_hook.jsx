import React, { useEffect, useState } from "react";

function Useeffext_hook() {
  const [Count, setCount] = useState(0);
  const [Decval, setDecval] = useState(0);
  function increment() {
    setCount(Count + 1);
  }

  function decrement() {
    setDecval(Decval - 1);
  }

  // use effect take a function and a dependency array. if we dont give dependency array, then it will reload
  // after every function.
  useEffect(() => {
    console.log("i am using useeffect hook");
  }, [Count,Decval]);
  return (
    <div>
      <div>
        <h1>{Count}</h1>

        <button
          onClick={increment}
          className="border border-gray-600 p-1 rounded-sm"
        >
          click
        </button>

        <h1>{Decval}</h1>
        <button
          onClick={decrement}
          className="border border-gray-600 p-1 rounded-sm"
        >
          click
        </button>
      </div>
    </div>
  );
}

export default Useeffext_hook;
