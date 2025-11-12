import type { Task } from "../types";

export const sortByDueDate=(tasks:Task[]):Task[]=>{
   return [...tasks].sort(
    (a,b)=>new Date(a.dueDate).getTime()-new Date(b.dueDate).getTime())
}

export const validateTask=(task:Task)=>{
    if(!task.id||!task.title||!task.description) return false;
    else

        return true;
}