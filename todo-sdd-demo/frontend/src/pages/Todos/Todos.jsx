import { Button, Empty, Spin } from "antd";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";
import { TodoFormModal } from "../../components";
import { MAX_TODOS } from "../../constants/todos";
import { useCreateTodo, useDeleteTodo, useGetTodos, useUpdateTodo } from "../../hooks/query/todos";
import {
  CenteredState,
  Container,
  Header,
  HeaderText,
  List,
  PageWrapper,
  Subtitle,
  Title,
} from "./Styles";
import TodoItem from "./TodoItem";

export default function Todos() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  const { data: todos = [], isLoading, isError, error } = useGetTodos();

  const { mutate: createTodo, isPending: isCreating } = useCreateTodo({
    onSuccess: () => {
      toast.success("Tarefa criada");
      closeModal();
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: updateTodo, isPending: isUpdating } = useUpdateTodo({
    onError: (err) => toast.error(err.message),
  });

  const { mutate: deleteTodo } = useDeleteTodo({
    onSuccess: () => toast.success("Tarefa excluída"),
    onError: (err) => toast.error(err.message),
  });

  const isAtLimit = todos.length >= MAX_TODOS;

  function openCreateModal() {
    setEditingTodo(null);
    setIsModalOpen(true);
  }

  function openEditModal(todo) {
    setEditingTodo(todo);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingTodo(null);
  }

  function handleEditSuccess() {
    toast.success("Tarefa atualizada");
    closeModal();
  }

  function handleSubmit(values) {
    if (editingTodo) {
      updateTodo({ id: editingTodo._id, ...values }, { onSuccess: handleEditSuccess });
      return;
    }

    createTodo(values);
  }

  function handleToggleDone(todo) {
    updateTodo({ id: todo._id, done: !todo.done });
  }

  function renderContent() {
    if (isLoading) {
      return (
        <CenteredState>
          <Spin size='large' />
        </CenteredState>
      );
    }

    if (isError) {
      return (
        <CenteredState>
          <Empty description={error.message} />
        </CenteredState>
      );
    }

    if (todos.length === 0) {
      return (
        <CenteredState>
          <Empty description='Nenhuma tarefa ainda. Crie a primeira!' />
        </CenteredState>
      );
    }

    return (
      <List>
        {todos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onToggleDone={handleToggleDone}
            onEdit={openEditModal}
            onDelete={deleteTodo}
          />
        ))}
      </List>
    );
  }

  return (
    <PageWrapper>
      <Container>
        <Header>
          <HeaderText>
            <Title>Minhas tarefas</Title>
            <Subtitle>
              {todos.length} de {MAX_TODOS} tarefas
            </Subtitle>
          </HeaderText>
          <Button type='primary' icon={<FiPlus />} onClick={openCreateModal} disabled={isAtLimit}>
            Nova tarefa
          </Button>
        </Header>

        {renderContent()}

        <TodoFormModal
          open={isModalOpen}
          todo={editingTodo}
          isSaving={isCreating || isUpdating}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      </Container>
    </PageWrapper>
  );
}
