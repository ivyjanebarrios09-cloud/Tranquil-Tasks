"use client";

import { useMemo } from 'react';
import { TaskItem } from "./task-item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@/types";

type TaskListProps = {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TaskList({ tasks, onToggleComplete, onDelete }: TaskListProps) {
  const { upcomingTasks, completedTasks } = useMemo(() => {
    const sortedTasks = [...tasks].sort((a, b) => a.time.localeCompare(b.time));
    return {
      upcomingTasks: sortedTasks.filter((task) => !task.completed),
      completedTasks: sortedTasks.filter((task) => task.completed),
    };
  }, [tasks]);

  return (
    <Tabs defaultValue="todo" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="todo">
          To-do
          <Badge variant="secondary" className="ml-2">{upcomingTasks.length}</Badge>
        </TabsTrigger>
        <TabsTrigger value="completed">
          Completed
          <Badge variant="secondary" className="ml-2">{completedTasks.length}</Badge>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="todo">
        <div className="space-y-3 pt-4">
          {upcomingTasks.length > 0 ? (
            upcomingTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onDelete={onDelete}
              />
            ))
          ) : (
            <p className="text-center text-muted-foreground py-8">
              All tasks completed! ✨
            </p>
          )}
        </div>
      </TabsContent>
      <TabsContent value="completed">
        <div className="space-y-3 pt-4">
          {completedTasks.length > 0 ? (
            completedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onDelete={onDelete}
              />
            ))
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No completed tasks yet.
            </p>
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
}
