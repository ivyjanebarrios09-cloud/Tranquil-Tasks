"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { suggestRelatedTasks } from "@/ai/flows/suggest-related-tasks";
import type { Task } from "@/types";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { AiSuggestions } from "@/components/ai-suggestions";

const formSchema = z.object({
  title: z.string().min(1, { message: "Task title cannot be empty." }).max(100),
  description: z.string().max(500).optional(),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: "Please enter a valid time in HH:MM format.",
  }),
  reminder: z.boolean().default(false),
});

type AddTaskFormProps = {
  onAddTask: (task: Omit<Task, "id" | "completed">) => void;
};

export function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [lastTaskKeywords, setLastTaskKeywords] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      time: "",
      reminder: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    onAddTask(values);
    form.reset();

    const keywords = `${values.title} ${values.description || ""}`;
    setLastTaskKeywords(keywords);
    setAiSuggestions([]);
    setIsAiLoading(true);
    try {
      const result = await suggestRelatedTasks({ taskKeywords: keywords });
      setAiSuggestions(result.suggestedTasks || []);
    } catch (error) {
      console.error("AI suggestion failed:", error);
    } finally {
      setIsAiLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a New Task</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Finalize project report" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Add more details about the task..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col sm:flex-row gap-6">
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="reminder"
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-end">
                     <div className="flex items-center space-x-2 h-10">
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <FormLabel className="!mt-0">Set Reminder</FormLabel>
                    </div>
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </form>
        </Form>
        {(isAiLoading || aiSuggestions.length > 0) && (
          <div className="mt-6">
             <AiSuggestions
                isLoading={isAiLoading}
                suggestions={aiSuggestions}
                onAddTask={(title) => onAddTask({ title, time: form.getValues('time') || '12:00', reminder: false })}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
