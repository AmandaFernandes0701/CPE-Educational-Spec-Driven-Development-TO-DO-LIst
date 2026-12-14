import { Button, Checkbox, Popconfirm, Tooltip } from "antd";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { TypeTag } from "../../components";
import { Item, ItemActions, ItemContent, ItemDate, ItemMeta, ItemTitle } from "./Styles";

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("pt-BR");
}

export default function TodoItem({ todo, onToggleDone, onEdit, onDelete }) {
  return (
    <Item>
      <Checkbox
        checked={todo.done}
        onChange={() => onToggleDone(todo)}
        aria-label='Marcar como concluída'
      />
      <ItemContent>
        <ItemTitle $done={todo.done}>{todo.title}</ItemTitle>
        <ItemMeta>
          <TypeTag type={todo.type} />
          <ItemDate>{formatDate(todo.createdAt)}</ItemDate>
        </ItemMeta>
      </ItemContent>
      <ItemActions>
        <Tooltip title='Editar'>
          <Button type='text' icon={<FiEdit2 />} onClick={() => onEdit(todo)} />
        </Tooltip>
        <Popconfirm
          title='Excluir tarefa?'
          description='Essa ação não pode ser desfeita.'
          okText='Excluir'
          cancelText='Cancelar'
          okButtonProps={{ danger: true }}
          onConfirm={() => onDelete(todo._id)}
        >
          <Button type='text' danger icon={<FiTrash2 />} aria-label='Excluir' />
        </Popconfirm>
      </ItemActions>
    </Item>
  );
}
