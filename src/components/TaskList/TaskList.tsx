import { useEffect, useState } from "react";
import TaskItem from  "/Users/eswar/Desktop/2025-rtt-54/mod9/task-manager-dashboard/src/components/TaskList/TaskItem.tsx"
import TaskForm from "../TaskForm/TaskForm";
import type {
  Task,
  TaskStatus,
} from "/Users/eswar/Desktop/2025-rtt-54/mod9/task-manager-dashboard/src/types/index.ts";
import { sortByDueDate } from "/Users/eswar/Desktop/2025-rtt-54/mod9/task-manager-dashboard/src/utils/taskUtils.ts";

export interface TaskListProps {
  tasks: Task[];
  addTask: (task: Task) => void;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

function TaskList({ tasks, addTask, onStatusChange, onDelete }: TaskListProps) {
  const [search, setSearch] = useState("");

  const [sortedTask, setSortedTask] = useState<Task[]>([]);

  useEffect(() => {
    setSortedTask(tasks);
  }, [tasks]);

  const filteredTask = sortedTask.filter(
    (task) =>
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search)
  );

  const handleSort = () => {
    const sorted = sortByDueDate(sortedTask);
    setSortedTask(sorted);
  };

  console.log("Rendering TaskList", tasks);
  return (
    <div>
      <input
        className="block min-w-0  m-4 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 outline-1 -outline-offset-1  
          outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
      />

      <button
        onClick={handleSort}
        className="bg-blue-500 text-white px-2 py-1 rounded m-2"
      >
        Sort by Due date
      </button>

      <TaskForm addTask={addTask} />

      <ul className="flex flex-col align-items-center ">
        {filteredTask.map((task) => (
          <li key={task.id}>
            <TaskItem
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TaskList;
