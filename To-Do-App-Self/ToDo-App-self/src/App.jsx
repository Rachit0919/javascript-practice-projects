

import './App.css'
import AddTasks from './components/AddTasks'
import { TaskProvider } from './context'
import SavedTasks from './components/SavedTasks';
import { useEffect, useState } from 'react';

function App() {

  const [tasks, setTasks] = useState([])

  
  const addTask = (task) => {
    setTasks((prev) => [{id: Date.now(), ...task},...prev])

  }
  const updateTask = (id, task) =>{
    setTasks((prev) => prev.map((prevTask) => prevTask.id === id? task: prevTask))
  }
  const deleteTask = (id)=>{
    setTasks((prev) => prev.filter((prevTask) => prevTask.id !== id))
  }

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem('tasks'))

    if(tasks && tasks.length() >0){
      setTasks(tasks)
    }
  }, [])

  useEffect(()=>{
    localStorage.setItem('tasks', JSON.stringify(tasks))
  },[tasks])
  

  return (
    <TaskProvider value={{}}>
      <div className="outer-margin">
        <div className="inner-margin">
            <div className="heading">
                <h2>TODO App</h2>

            </div>

            <div className="add-task same-padding">
                
                 <AddTasks/>

            </div>

            <div className="saved-tasks-heading">
                <h2>Tasks</h2>
            </div>

            <SavedTasks/>

        </div>
        </div>
    </TaskProvider>
  )
}

export default App
