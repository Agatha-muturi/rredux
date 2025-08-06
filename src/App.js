import {useState} from 'react';
import './App.css';
import AddTask from './components/Addtask'; 

export default function App() {
  const [tasks,setTasks]=useState([]);
  const[filter,setFilter]=useState('all');
  
  const filteredTasks = tasks.filter((t) => 
    filter==='all'? true:filter==='done'? t.isDone: !t.isDone
);
const addTask = (task) => setTasks([...tasks, task]);

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, isDone: !t.isDone } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const editTask = (id, description) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, description } : t)));
    return (
      <div className="max-w-md mx-auto mt-10 p-4 border rounded-lg shadow-lg space-y-4 bg-white display-flex">
       <h1 className="text-xl font-bold text-center">TO DO APP</h1> 
       <AddTask onAdd={addTask}/>
       <div className="flex justify-around">
        <button onClick={() => setFilter("all")}></button>
        <button onClick={() => setFilter("done")}></button>
        <button onClick={() => setFilter("not")}></button>
       </div>
       <listTask
       tasks={filteredTasks}
       onToggle={toggleTask}
       onDelete={deleteTask}
       onEdit={editTask}
       />
      </div>

    );
  };
  
  
  
 



