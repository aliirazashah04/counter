import { useState } from 'react'


function App() {
 
const [count, setCount] = useState(0)


  return (
    <div className='flex justify-center mt-20'>
    <div className="flex flex-col items-center  justify-center  text-2xl font-bold h-100 w-100 rounded-full border-4 ">
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
     
     </div>
     </div>
  )
}

export default App
