import './App.css'
import Counter from './Counter'

function App() {

/* function handleclick (){
  alert("click")
} */
const handleclick2 = () => {
 alert("click2")
}
const handleAdd5 = (num) => {
const newNum = num + 15;
alert(newNum)
}
  return (
    <>
    <h1>Vite + React</h1>
    <Counter></Counter>
    {/* <button onClick={handleclick()}>click me</button> */}
    <button onClick={handleclick2}>click me</button>
    <button onClick={() => handleAdd5(10)}>click add 5</button>
    </>
  )
}

export default App
