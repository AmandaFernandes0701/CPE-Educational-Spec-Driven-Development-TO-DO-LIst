import { getTodoTypeLabel } from "../../../constants/todos";
import { colors } from "../../../styles/styleVariables";
import { StyledTag } from "./Styles";

export default function TypeTag({ type }) {
  return <StyledTag color={colors.todoTypes[type]}>{getTodoTypeLabel(type)}</StyledTag>;
}
