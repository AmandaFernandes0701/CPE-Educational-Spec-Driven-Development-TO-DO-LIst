import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../../services/api/todos";

const TODOS_QUERY_KEY = ["todos"];

export function useGetTodos() {
  return useQuery({
    queryKey: TODOS_QUERY_KEY,
    queryFn: getTodos,
  });
}

export function useCreateTodo({ onSuccess = () => {}, onError = () => {} } = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
      onSuccess(data);
    },
    onError,
  });
}

export function useUpdateTodo({ onSuccess = () => {}, onError = () => {} } = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTodo,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
      onSuccess(data);
    },
    onError,
  });
}

export function useDeleteTodo({ onSuccess = () => {}, onError = () => {} } = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
      onSuccess(data);
    },
    onError,
  });
}
