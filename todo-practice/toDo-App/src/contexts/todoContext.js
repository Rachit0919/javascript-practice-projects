import { createContext,useContext } from "react";


export const taskContext = createContext({

    allTasks: [
        {
            id: 1,
            taskName: "Gym",
            completed: false
        }
    ],

    addTasks: (taskName) =>{},
    deleteTasks: (id) =>{},
    toggleComplete: (id) => {},
    updateTask:(id, taskName) =>{}

})


export const useTask = () =>{
    return useContext(taskContext)
}

export const TaskProvider = taskContext.Provider