// import React ,{useState} from 'react'

// const App = () => {
//   //let count =0;
//       const [count,setCount] = useState(0);
//   function increase(){

//   //  count ++
//     //count+1;
//     setCount((prev) =>  prev+1);
//     console.log(count);
    

//   }
//   function reset(){

//   }
//   function decrease(){

//   }
//   return (
//     <div>
//       <h1>
//         React state
//       </h1>
//       <h2>count value :{count}</h2>
//       <button onClick={increase}>increase</button>
//       <button onClick={reset}>reset</button>
//       <button onClick={decrease}>decrease</button>
//     </div>
//   )
// }

// export default App
import Counter from "./components/Counter";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <Counter />
    </div>
  );
}

export default App;