import { useState } from 'react'

import './App.css'
import TodoForm from './components/TodoForm';

function App() {

  const [tasks, setTasks] = useState([]);

  const addTask = (task)=>{
    setTasks(prev => [...prev, task])
    console.log(tasks)
  }

  return (
    <>
      <div className="sm:w-full  sm: h-screen bg-white flex justify-center items-center" >
        <div className="bg-[#e5e5e5] text-black  flex justify-center items-center">
          <div className='bg-white border-[#abcea1] border-[5px] rounded'>

            <div className='font-Edu-Qld-Hand text-3xl font-bold  m-5  '>
              TODO App
            </div>

            <TodoForm addTask={addTask} />

            <ul>
              {
                tasks.map(item => (
                  <li>{item}</li>
                ))
              }
            </ul>

            <div className="font-Edu-Qld-Hand text-center font-semibold text-xl  ">
              Tasks
            </div>

            <div>'</div>
          </div>
        </div>
        
      </div>
      
    </>
  )
}

export default App
