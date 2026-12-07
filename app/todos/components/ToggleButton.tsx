"use client";

import {useState} from "react";
type ToggleButtonProps ={
    id: number;
    completed: boolean;
};

export function ToggleButton({id:id, completed:Iscompleted}:ToggleButtonProps){
    const[completed, setCompleted]=useState(Iscompleted);
    console.log(id)
   
    return(
        <button 
            type="button"
            onClick={() => {
            setCompleted(!completed);}}>
            {completed ? "完了" : "未完了"}
        </button>
    )
}