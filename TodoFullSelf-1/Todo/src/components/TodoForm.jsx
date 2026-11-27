import React from 'react'
import {useState} from 'react';

function TodoForm({addTask}) {

    const [task, setTask] = useState('');

    const updateInput = (e)=>{
        setTask(e.target.value);
    }

    const onFormSubmit = ()=> {
        addTask(task);
        setTask('');
    }

    return (
        <div className="bg-[#e2eede] p-2  font-Dosis m-4 flex justify-between items-center">
            <input onChange={updateInput} type='text' value={task} className="bg-[#e2eede] w-full p-2 "></input>
            <button onClick={onFormSubmit} className='bg-amber-400 max-h-fit rounded-md px-2 py-1 ms-2'>Add</button>
        </div>
    )
}

export default TodoForm
