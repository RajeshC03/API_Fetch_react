import { useEffect, useState } from "react"

import Demo from './Demo.jsx'
import "./App.css"
import ApiFetch from "./ApiFetch.jsx"

import FetchMovie from "./FetchMovie.jsx"

function App(){

  // let [count1,setcount1] = useState(0);

  // let [count2,setcount2] = useState(0);
 


  // let updateCount1 = ()=> {

  //   setcount1(count1+1);
  // }



  // let updateCount2 = ()=>{

  //   setcount2(count2+1);
  // }



  // useEffect(()=>{

  //   console.log("Effect Code")
  // },[count2])

  // let [toggle,settoggle] = useState(false)

  // let updatetoggle=()=>{

  //   settoggle(!toggle)
  // }



  return(

    // <div className="app">

    //   <button onClick={updateCount1}>Count 1: {count1}</button>

    //   <button onClick={updateCount2}>Count 2: {count2}</button>

    // </div>

    <div className="app">

      {/* {toggle && <Demo/>}

      <button onClick={updatetoggle}>{toggle?"Remove":"Add"}</button> */}

      {/* <ApiFetch/> */}

      <FetchMovie/>

    </div>

    

  )
}


export default App;




