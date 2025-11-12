import React, { useState } from "react";
import {validateTask} from "/Users/eswar/Desktop/2025-rtt-54/mod9/task-manager-dashboard/src/utils/taskUtils.ts";
export type TaskStatus = "pending" | "in-progress" | "completed";
export type TaskPriority = "low" | "medium" | "high";

export interface formTasks {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

export interface TaskFormProps {
  addTask: (task: formTasks) => void;
}

function TaskForm({ addTask }: TaskFormProps) {


  const [formData, setFormData] = useState<formTasks>({
    id: "",
    title: "",
    description: "",
    status: "pending",
    priority: "low",
    dueDate: "",
  });

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target; //destructure name and value
    setFormData((prevFormData) => ({
      ...prevFormData, //spread existing state
      [name]: value, //update changed field using computed property name
    }));
  };

  const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if(!validateTask(formData)){
      alert('Please fill in all fields (id,title,description');
      return;
    }
    addTask(formData);
    console.log("Form Data", formData);

    setFormData({
      id: "",
      title: "",
      description: "",
      status: "pending",
      priority: "low",
      dueDate: "",
    });
  };

  return (
    <form
      onSubmit={submitForm}
      className="border border-gray-900 p-8 pb-12 text-base/7 font-semibold text-gray-900 m-4"
    >
      <div>
        <label>Id:</label>

        <input
          className="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 outline-1 -outline-offset-1  
          outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
          type="text"
          name="id"
          value={formData.id}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Title:</label>
        <input
          className="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 outline-1 -outline-offset-1  
          outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Description:</label>
        <textarea
          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 
        outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="status">Choose Status</label>
        <select
          className="outline-1 -outline-offset-1 
        outline-gray-300 m-2"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In-Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div>
        <label htmlFor="priority">Choose Status</label>
        <select
          className="outline-1 -outline-offset-1 
        outline-gray-300 m-2"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div>
        <label htmlFor="dueDate">Due Date</label>
        <input
          className="outline-1 -outline-offset-1 
        outline-gray-300 m-2"
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={handleChange}
          placeholder="Choose due date.."
        ></input>
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-2 py-1 rounded"
      >
        Add Task
      </button>
    </form>
  );
}
export default TaskForm;
