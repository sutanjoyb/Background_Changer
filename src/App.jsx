import { useState } from "react";

function App() {
  const [color, setColor] = useState("white");

  return (
    <>
    
      <div
        className="w-full h-screen duration-200"
        style={{ backgroundColor: color }}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 gap-3">

          <button
          onClick={() => setColor("red")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "red" }}
          >
            Red
          </button>

          <button
          onClick={() => setColor("green")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "green" }}
          >
            Green
          </button>

          <button
          onClick={() => setColor("blue")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "blue" }}
          >
            Blue
          </button>

          <button
          onClick={() => setColor("aqua")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "aqua" }}
          >
            Aqua
          </button>

          <button
          onClick={() => setColor("maroon")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "maroon" }}
          >
            Maroon
          </button>

          <button
          onClick={() => setColor("brown")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "brown" }}
          >
            Brown
          </button>

          <button
          onClick={() => setColor("black")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "black" }}
          >
            Black
          </button>

          <button
          onClick={() => setColor("crimson")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "crimson" }}
          >
            Crimson
          </button>

          <button
          onClick={() => setColor("blueviolet")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "blueviolet" }}
          >
            Violet
          </button>

          <button
          onClick={() => setColor("hotpink")}
            className="outline-none px-4 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "hotpink" }}
          >
            Pink
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
