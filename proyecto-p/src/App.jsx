import { useState } from "react";
import Component from "./Component"
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [contador, setContador] = useState(0);
  return (
    <div>
      <h1>My project</h1>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
      <button onClick={() => setContador(contador - 1)}>Reducir</button>
      <button onClick={() => setContador(0)}>Reset</button>

      <Component texto={contador} />
      <Component texto={"This is my work"} />
    
    </div>
  )
}

export default App;
