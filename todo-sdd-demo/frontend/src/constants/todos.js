export const MAX_TODOS = 50;

export const TODO_TYPES = [
  { value: "work", label: "Trabalho" },
  { value: "personal", label: "Pessoal" },
  { value: "study", label: "Estudo" },
];

export function getTodoTypeLabel(type) {
  return TODO_TYPES.find((item) => item.value === type)?.label ?? type;
}
