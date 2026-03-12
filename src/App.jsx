
import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {

  const handle1 = () => {
    alert("Btn clicked");
  };

  const handle2 = (num) => {
    const newNum = num + 2;
    alert(newNum); 
  };

  return (
    <>
      
      <h1>Vite + React</h1>

      <Batsman></Batsman>

      <Counter></Counter>
      
      <button onClick={handle1}>Click Me</button>

      <button onClick={() => handle2(4)}>Sum math</button>
    </>
  )
}

export default App
