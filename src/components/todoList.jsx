import React, { useState} from "react";

const Todolist = () => {
    const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState('')

    const handleChange = (e) => {
        setNewTask(e.target.value)
    }

    const handleAddTask = () => {
        if(newTask.trim() !== '')
            setTasks([...tasks, newTask])
            setNewTask('')
    }

    const handleDeleteTask = (deleteIndex) => {
        const updatedTask = tasks.filter((task, index) => index !== deleteIndex)
        setTasks(updatedTask)
    }

    const handleMoveUp = (index) => {
        if(index > 0){
        const updatedTask = [...tasks];
        [updatedTask[index], updatedTask[index - 1 ]] = [updatedTask[index -1], updatedTask[index]]
        setTasks(updatedTask)
        }
    }
    
    const handleMoveDown = (index) => {
        if(index < tasks.length - 1){
        const updatedTask = [...tasks];
        [updatedTask[index], updatedTask[index + 1 ]] = [updatedTask[index + 1], updatedTask[index]]
        setTasks(updatedTask)
        }
    }

    const handleClear = () => {
        setNewTask('')
    }
    const displayClearButton = newTask.length > 0

    return (
        <div>
            <input type="text" value={newTask} onChange={handleChange}/>
           {displayClearButton && <button onClick={handleClear}>Clear</button>}
           <button onClick={handleAddTask}>Add Task</button>
           <ul>
           {tasks.map((task, index) => {
            return <li key={index}>{task}
            <button onClick={() => handleDeleteTask(index)}>delete</button>
            <button onClick={() => handleMoveUp(index)}>Up</button>
            <button onClick={() => handleMoveDown(index)}>Down</button>            
            </li> 
           })}
           </ul>
        </div>
    )
}

export default Todolist