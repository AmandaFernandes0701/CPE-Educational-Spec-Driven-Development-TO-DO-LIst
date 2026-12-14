import { Form, Input, Modal, Select } from "antd";
import { useEffect } from "react";
import { TODO_TYPES } from "../../../constants/todos";
import { FormContainer } from "./Styles";

export default function TodoFormModal({ open, todo, isSaving, onSubmit, onClose }) {
  const [form] = Form.useForm();
  const isEditing = Boolean(todo);

  useEffect(() => {
    if (open) {
      form.setFieldsValue({ title: todo?.title ?? "", type: todo?.type });
    }
  }, [open, todo, form]);

  async function handleOk() {
    try {
      const values = await form.validateFields();
      onSubmit({ title: values.title.trim(), type: values.type });
    } catch {
      // O Antd já exibe os erros de validação no formulário.
    }
  }

  return (
    <Modal
      open={open}
      title={isEditing ? "Editar tarefa" : "Nova tarefa"}
      okText={isEditing ? "Salvar" : "Criar"}
      cancelText='Cancelar'
      confirmLoading={isSaving}
      onOk={handleOk}
      onCancel={onClose}
      forceRender
    >
      <FormContainer>
        <Form form={form} layout='vertical' requiredMark={false}>
          <Form.Item
            name='title'
            label='Título'
            rules={[
              { required: true, whitespace: true, message: "O título é obrigatório" },
              { max: 120, message: "Máximo de 120 caracteres" },
            ]}
          >
            <Input placeholder='Ex.: Estudar React Query' maxLength={120} showCount />
          </Form.Item>
          <Form.Item
            name='type'
            label='Tipo'
            rules={[{ required: true, message: "Escolha um tipo" }]}
          >
            <Select placeholder='Selecione' options={TODO_TYPES} />
          </Form.Item>
        </Form>
      </FormContainer>
    </Modal>
  );
}
