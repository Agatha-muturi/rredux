import {useState} from 'react';

export default function AddTask({onAdd}) {
    const [description, setDescription]=useState('');
    
    const handleAdd = () => {
        if (description.trim()){
            onAdd({id: Date.now(), description, isDone:false});
            setDescription('');
        }
    };
      return (
        <div>
          <input
          className='border p-2 flex-1'
          placeholder='Enter task description'
          value={description}
          onChange={(e)=> setDescription(e.target.value)}
          />
          <button className='bg-blue-600 text-white px-4 py-2' onClick={handleAdd}>Add Task</button>
        </div>
      );
    }
    
    
    
