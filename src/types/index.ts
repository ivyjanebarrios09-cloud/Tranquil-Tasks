export type Task = {
  id: string;
  title: string;
  time: string;
  description?: string;
  completed: boolean;
  reminder: boolean;
};
