"use client";

import Task from "../_components/task";
import { Space_Grotesk } from "next/font/google";
import styles from "./todo.module.css";
import { useState } from "react";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function TodoPage() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setTasks([...tasks, newTask]);
    setNewTask(""); // Clear input after submission
  }

  return (
    <main className={styles.main}>
      <h1 className={`${styles.title} ${spaceGrotesk.className}`}>To-Do</h1>
      <form onSubmit={handleSubmit}>
        <input className={styles["task-input"]} type="text" placeholder="Add a new task..." value={newTask} onChange={(e) => setNewTask(e.target.value)} />
      </form>
      
      {tasks.map((tasks, index) => {
        return <Task key={index} text={tasks} />;
      })}
    </main>
  );
}