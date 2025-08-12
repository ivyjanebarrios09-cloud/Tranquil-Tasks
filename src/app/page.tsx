"use client";

import { useState, useEffect, useCallback } from "react";
import type { Task } from "@/types";
import { Header } from "@/components/header";
import { AddTaskForm } from "@/components/add-task-form";
import { TaskList } from "@/components/task-list";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem("tranquil-tasks");
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.error("Failed to parse tasks from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("tranquil-tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage", error);
    }
  }, [tasks]);

  useEffect(() => {
    if (typeof window !== 'undefined' && "Notification" in window) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
    }

    const timeouts = new Map<string, NodeJS.Timeout>();

    tasks.forEach((task) => {
      if (!task.completed && task.reminder && task.time) {
        const [hours, minutes] = task.time.split(":").map(Number);
        const now = new Date();
        const taskTime = new Date();
        taskTime.setHours(hours, minutes, 0, 0);

        if (taskTime.getTime() < now.getTime()) {
          taskTime.setDate(taskTime.getDate() + 1);
        }

        const timeoutMs = taskTime.getTime() - now.getTime();
        if (timeoutMs > 0) {
          const timeoutId = setTimeout(() => {
            if (Notification.permission === "granted") {
              new Notification("Tranquil Tasks Reminder", {
                body: `It's time for: ${task.title}`,
              });
            }
          }, timeoutMs);
          timeouts.set(task.id, timeoutId);
        }
      }
    });

    return () => {
      timeouts.forEach((timeoutId) => clearTimeout(timeoutId));
    };
  }, [tasks]);
  
  const addTask = useCallback((task: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }, []);

  const toggleTaskCompletion = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 pb-12">
        <div className="max-w-2xl mx-auto space-y-8">
          <AddTaskForm onAddTask={addTask} />
          <TaskList
            tasks={tasks}
            onToggleComplete={toggleTaskCompletion}
            onDelete={deleteTask}
          />
        </div>
      </main>
    </>
  );
}
