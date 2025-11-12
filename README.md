# Task Manager Dashboard

**React + TypeScript + Tailwind CSS** 
project for managing tasks efficiently — add, search, sort, and manage tasks with light/dark mode support.

##  Features

*Add, edit, and delete tasks  
*Filter tasks using search  
*Sort tasks by due date  
*Toggle between Light and Dark themes  
*Input validation  
*LocalStorage data persistence  

## Components

### **1. Dashboard**

Main container managing:
- Task state
- Theme state (light/dark)
- `TaskList`


Usage:
Toggle theme:
<div className={settings.theme === 'dark' ? 'dark-mode' : 'light-mode'}>
  <button onClick={updateTheme}>Toggle Mode</button>
  <TaskList ... />
</div>
2. TaskList

Handles:

Task display, Searching, Sorting by due date

const filteredTask = tasks.filter(task =>
  task.title.toLowerCase().includes(search) ||
  task.description.toLowerCase().includes(search)
);

const handleSort = () => {
  const sorted = sortByDueDate(tasks);
  setSortedTask(sorted);
};

3. TaskForm


Handles input and form validation before adding new tasks.

if (!validateTask(formData)) {
  alert("Please fill all required fields.");
  return;
}
addTask(formData);
Fields include:

id, title, description

status, priority, dueDate

4. TaskItem

Displays individual task details and includes:

Status update dropdown

Delete button

**Utility Functions


sortByDueDate
Sorts tasks based on due date.

export const sortByDueDate = (tasks: Task[]): Task[] => {
  return [...tasks].sort(
    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  );
};

validateTask
Ensures all required fields are filled before adding a new task.

export const validateTask = (task: Task) => {
  if (!task.id || !task.title || !task.description) return false;
  return true;
};

** Styling
Implemented with Tailwind CSS and theme toggling using simple conditional classes.

