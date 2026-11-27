import { useState } from 'react'

import './App.css'

function App() {
  const [time, setTime] = useState(50)

  const startTimer = () =>{
    setInterval(() => {
      setTime(prev => prev +10)
    }, 10);
    
  }
  const stopTimer = () =>{

    setTime(prev => {
      console.log(prev);
    })

  }

  const timeFormat = (time) =>{

    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000)
;
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));

    const hours = Math.floor(milliseconds / (1000 * 60 * 60));

    const milliseconds = time % 1000;


    return `${String(hours)}: ${String(minutes)} : ${String(seconds)} : ${String(milliseconds)}`
  }
  return (
    <>
      
     <div>
        <h2>{timeFormat(time)}</h2>
        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
        <button onClick={{resetTimer}}>Reset</button>
     </div>
    </>
  )
}

export default App
