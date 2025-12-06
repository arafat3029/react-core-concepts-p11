import Counter from './Counter'
import Batsment from './Batsmant'
import './App.css'

function App() {
  function handleClick() {
    alert('Button clicked!')
  }
  
  const handleClick3 = () => {
    alert('Button 3 clicked!')
  }

  const handleAdd5 = (num) => {
    const nnewNum = num + 5
    alert(nnewNum)
  }

  return (
    <>
      <h3>Vite + React</h3>
      <Batsment />
      <Counter />




      {/* <button onClick="handleClick()">click Me</button> */}
      <button onClick={handleClick}>click Me</button>
      <button onClick={function handleClick2(){
        alert('Button 2 clicked!')
      }}>click Me2</button>

      <button onClick={handleClick3}>click Me3</button>
      <button onClick={() => alert("Click 4")}>click Me4</button>


      <button onClick={() => handleAdd5(10)}>click Add 5</button>

    </>
  )
}

export default App
