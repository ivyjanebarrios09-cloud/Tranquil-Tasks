"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Clock, AlignLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

type TaskItemProps = {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TaskItem({ task, onToggleComplete, onDelete }: TaskItemProps) {
  return (
    <Card
      data-state={task.completed ? "completed" : "pending"}
      className={cn(
        "transition-all duration-300 ease-in-out",
        "data-[state=completed]:bg-primary/10 data-[state=completed]:border-primary/20"
      )}
    >
      <CardContent className="p-4 flex items-start gap-4">
        <Checkbox
          id={`task-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => onToggleComplete(task.id)}
          className="mt-1 shrink-0"
          aria-label={`Mark ${task.title} as complete`}
        />
        <div className="flex-grow grid gap-1">
          <label
            htmlFor={`task-${task.id}`}
            className={cn(
              "font-medium cursor-pointer transition-all",
              task.completed && "line-through text-muted-foreground"
            )}
          >
            {task.title}
          </label>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-4 w-4 mr-1.5" />
            <span>{task.time}</span>
          </div>
          {task.description && (
            <div className="flex items-start text-sm text-muted-foreground">
              <AlignLeft className="h-4 w-4 mr-1.5 mt-0.5 shrink-0" />
              <p className="flex-1">{task.description}</p>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 h-8 w-8 text-muted-foreground hover:text-destructive"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task ${task.title}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
