import React, { useState } from "react";
import "./App.css";
import Common_btn from "./Components/Common_btn";
import UseState from "./Components/UseState";
import Useeffext_hook from "./Components/Hooks/Useeffext_hook";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="min-h-screen  bg-black">
      <div className="flex items-center justify-center">
        <div className="bg-zinc-700 p-8 rounded-2xl shadow-lg w-full max-w-sm text-center">
          <h2 className="text-gray-300 text-lg mb-2 tracking-wide">
            Counter App
          </h2>

          <h1 className="text-white text-6xl font-bold mb-6">{count}</h1>

          <div className="flex gap-4 justify-center">
            <Common_btn title="increment" funct={increment} />

            <Common_btn title="decrement" funct={decrement} />

            <Common_btn title="reset" funct={reset} />
          </div>
        </div>
      </div>

      <div className="mt-10 p-6">
        <div>
          <h1>all about usestate</h1>
          <UseState />
        </div>
      </div>

      <div className="mt-10 p-3">
        <Useeffext_hook/>
      </div>
    </div>
  );
}

export default App;
