import React, { useState } from 'react'
import { useTask } from '../contexts';
function TodoForm() {

    const [taskName, setTask] = useState('')
    const {addTasks} = useTask();

    const add = (e) =>{
        e.preventDefault();

        if(!taskName) return;
        addTasks({taskName, completed: false})
        // setTask({task: task, completed: false})  // meaning of above line is same as this
        setTask('')

    }
    

    return (
        <form  className="flex"
        onSubmit={add}>
            <input
                type="text"
                
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={taskName}
                onChange={(e) => setTask(e.target.value) }
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;

