import { useEffect, useState, } from 'react'
import { TaskProvider } from './contexts'
import './App.css'
import { TodoForm, TodoItem } from './components'

function App() {
  const [allTasks, setTasks] = useState([])

  const addTasks = (task) =>{
    setTasks((prev)=>[{id:Date.now(), ...task},...prev])
  }

  const updateTasks = (id, task) =>{
    setTasks((prev) => prev.map((prevTasks) => prevTasks.id ===id? task: prevTasks))
  }

  const deleteTasks = (id) =>{
    setTasks((prev) => prev.filter((prevTasks) => prevTasks.id !== id))
  }

  const toggleComplete = (id) =>{
    setTasks((prev) => prev.map((prevTasks) => prevTasks.id === id? {...prevTasks, completed: !prevTasks.completed}: prevTasks))
  }


  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem('Tasks'))

    if(tasks && tasks.length > 0) {
      setTasks(tasks)
    }
  },[])

  useEffect(() =>{
    localStorage.setItem('Tasks', JSON.stringify(allTasks))
  })

  return (
    <TaskProvider value={{allTasks,addTasks, updateTasks, deleteTasks, toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */}  
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        {allTasks.map((task) =>(
                          <div key={task.id}
                          className='w-full'>
                            <TodoItem task={task}/>
                          </div>
                        ))}
                    </div>
                </div>
            </div>
    </TaskProvider>
  )
}

export default App
