import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTask, listTasks, setTaskDone } from "./tasksApi";
import type { Task, TaskInput } from "./tasksApi";

export function useTasksQuery() {
  return useQuery({
    queryFn: listTasks,
    queryKey: ["tasks"]
  });
}

export function useTaskMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["tasks"] });

  return {
    create: useMutation({ mutationFn: (input: TaskInput) => createTask(input), onSuccess: invalidate }),
    setDone: useMutation({
      mutationFn: ({ task, done }: { task: Task; done: boolean }) => setTaskDone(task, done),
      onSuccess: invalidate
    })
  };
}
