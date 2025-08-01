
import { useState,useEffect, useRef } from 'react'
import './App.css'
import { useReducer } from 'react';

function App() {
  const[time,setTime] = useState(0);
/*const[count,setCount]=useState(0);
let val=useRef(0);
let btnRef=useRef();
function handleIncrement(){
  val.current=val.current+1;
  console.log("value of val:",val.current)
  setCount(count+1);
}
//that will run on every render
useEffect(() => {
console.log("i will render on every ui");

})
function changeColor(){
btnRef.current.style.backgroundColor = "red";*/
let timerRef=useRef(null)

function handleStart(){
  timerRef.current=  setInterval(() => {
    setTime(time=>time+1)
  }, 1000);

}
function handleStop(){
 clearInterval(timerRef.current);
 timerRef.current=null;
 //setTime(0);
}
function handleReset(){
 handleStop();
 setTime(0);
}




  return (
   <div>
    <h1>Stopwatch:{time} seconds</h1>
    <button onClick={handleStart}>start</button>
    <br />
     <button onClick={handleStop}>stop</button>
    <br />
     <button onClick={handleReset}>Reset</button>
    <br />
   {/*<button ref={btnRef}
    onClick={handleIncrement}>Increment</button>
    <br />
    <button onClick={changeColor}>change color of 1st button</button><br />
    <div>
      count:{count}
    </div>*/}
   </div>
  )
}

export default App
