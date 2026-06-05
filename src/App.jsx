import React, { useState } from "react";

const App = () => {
  const [color, setColor] = useState("Olive");
  let changeColor = (color) => {
    setColor(color);
  };
  return (
    <div
      className="w-full h-screen duration-200 bg-black"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex- justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg  px-3 py-2 rounded-3xl w-full max-w-2xl">
          <button
            onClick={() => {
              changeColor("red");
            }}
            className="px-3 py-2 text-white bg-red-500 rounded-3xl"
          >
            red
          </button>
          <button
            onClick={() => {
              changeColor("green");
            }}
            className="px-3 py-2 text-white bg-green-500 rounded-3xl"
          >
            green
          </button>
          <button
            onClick={() => {
              changeColor("blue");
            }}
            className="px-3 py-2 text-white bg-blue-500 rounded-3xl"
          >
            blue
          </button>
          <button
            onClick={() => {
              changeColor("orange");
            }}
            className="px-3 py-2 text-white bg-orange-500 rounded-3xl"
          >
            orange
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
