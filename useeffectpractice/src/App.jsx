

// import React, {useEffect, useState} from 'react'

// const App = () => {
//   const[count,setCount]=useState (0)

//   const handlecount=()=>{
//     setCount(prev=>prev+10)
//   }


//   useEffect(()=>{
//      alert("hello this is count phase")

//   })

//   useEffect(()=>{
//      alert("hello this is count phase2")

//   })

//   useEffect(()=>{
//      fetch("https://fakestoreapi.com/products").then(res=>res.json()).then(res=>console.log(res))

//   })

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={handlecount}></button>
//     </div>
//   )
// }

// export default App



// import React, { useEffect, useState } from 'react';

// const App = () => {        
//   const [count, setCount] = useState(0);

//   const handleCount = () => {
//     setCount((prev) => prev + 10);
//   };

//   // Runs only once when component mounts
//   useEffect(() => {
//     alert("hello this is count phase");
//   }, []);

//   // Runs every time `count` changes
//   useEffect(() => {
//     alert("hello this is count phase2, count is " + count);
//   }, [count]);

//   // Runs only once for fetching products
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((res) => console.log("Products:", res));
//   }, []);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={handleCount}>Increase</button>
//     </div>
//   );
// };

// export default App;




// import React, {useEffect,useState} from 'react'

// const App = () => {
//   const[count,setCount]=useState(0)
//   const HandleCount=()=>{
//     setCount ((prev)=>prev+10)

//   }
//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={HandleCount}>Increase</button>
//     </div>
//   )
// }

// export default App




// import React, {useState} from 'react'

// const App = () => {
//   const[count,setCount]=useState(0)
//   const handleCount=()=>{
//    setCount((prev)=>prev+10)
//   }
//     return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={handleCount}>Increase</button>
//     </div>
//   )
// }

// export default App



// import React, {useState} from 'react'

// const App = () => {
//   const[count,setCount]=useState(0);
//   const handleCount=()=>{
//    setCount((prev)=>prev+10)
//   }

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={handleCount}>Increase</button>
//     </div>
//   )
// }

// export default App



import React,{useState,useEffect} from 'react'

const App = () => {
  const[count,setCount]=useState(0)
  const handleCount=()=>{
   setCount((prev)=>prev+10)
  }

  useEffect(()=>{
    alert ("hello this is count phase")
  } )

  useEffect(()=>{
    alert ("hello this is count phase2,count is+ count")
  } )

  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json ())
    .then((res)=>console.log("products;,res"))
  } )

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={handleCount}>Increase</button>
    </div>
  )
}

export default App