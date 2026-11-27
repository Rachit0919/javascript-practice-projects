/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";


export const taskContext = createContext({
    tasks:[{
        
        
        id: "09-09-19",
        taskActivity: "Back exercise",
        
    }],

    addTask: (taskActivity) =>{},
    updateTask: (id,taskActivity) => {},
    deleteTask: (taskActivity) => {},
    
})


export const useTodo = () =>{
    return useContext(taskContext)
}

export const TaskProvider = taskContext.Provider; 