import { useState } from "react";

function App() {
  
  const [number,setNumber] = useState("");
  const [expresion,setExpresion] = useState([])

  const handleClick = (value)=>{
       setNumber(value);
       setExpresion([...expresion,value]);
  }

  const handleResult = ()=>{

    const result = expresion
    .join("")
    .split(/(\D)/)
    .map(value => (value.match(/\d/) ? parseInt(value,0): value))
    .reduce((acc, value, index, array)=>{
        switch(value){
              case "+":
                return (acc = acc + array[index + 1]);
              case "-":
                 return (acc = acc - array[index + 1]);
              case "*":
                return (acc = acc * array[index + 1]);
              case "/":
                return (acc = acc / array[index + 1]);
              default:
                return acc;
        }
    })

    setExpresion('');
    setNumber(result)

  }
  return (
    <div className="" >
        <h2 className="p-10 bg-gray-400 w-96 rounded-lg mx-auto font-serif text-2xl my-5 ">{number}</h2>
        <span className="text-2xl">{expresion}</span>

        <section className="flex bg-slate-200 w-96 mx-auto h-full mt-5 p-2 gap-2">
          <section className="grid grid-cols-3 gap-2">
            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(9)} >9</button>
            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(8)} >8</button>
            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(7)} >7</button>

            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(6)} >6</button>
            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(5)} >5</button>
            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(4)} >4</button>

            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(3)} >3</button>
            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(2)} >2</button>
            <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick(1)} >1</button>

            <button className=" col-span-3 bg-gray-500 rounded-lg text-2xl py-5" onClick={()=> handleClick(0)} >0</button>
          </section>
          <section className="grid grid-cols-1 gap-2">
          <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick("+")} >+</button>
          <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick("-")} >-</button>
          <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick("*")} >*</button>
          <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleClick("/")} >/</button>
          <button className="px-10 py-5 bg-gray-500 rounded-lg text-2xl" onClick={()=> handleResult()}>=</button>

          </section>
        </section>
    </div>
  )
}

export default App;
