import { useState } from "react";
import  TaskList from "../TaskList/TaskList";
import type {Task} from "/Users/eswar/Desktop/2025-rtt-54/mod9/task-manager-dashboard/src/types/index.ts"

interface UserSetting{
  theme:'light'|'dark'
}

    function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);

  
  const [settings,setSettings]=useState<UserSetting>({theme:'light'})

  const updateTheme=()=>{
    setSettings(prevSettings=>({
      ...prevSettings, theme:prevSettings.theme==='light'?'dark':'light',
    })
          
    )
  }
 
  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task]);
  };

  const onStatusChange = (id: string, newStatus: Task["status"]) => {
    setTasks(prev => 
      prev.map(task => task.id === id ? { ...task, status: newStatus } : task)
    );
  };

  const onDelete = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };
    return(
         
       
            <div className={`min-h-screen p-4 ${
        settings.theme === "dark" ? "bg-gray-300 text-white" : "bg-white text-black"
      }`}>
                  <button className="bg-blue-500 text-white px-2 py-1 rounded m-4" onClick={updateTheme}>Toggle Mode</button>
                 <TaskList
                    tasks={tasks} 
                    addTask={addTask}
                    onStatusChange={onStatusChange}
                    onDelete={onDelete}
                
                 />
            </div>
           
            
      

    )
}


// TaskList
export default Dashboard;