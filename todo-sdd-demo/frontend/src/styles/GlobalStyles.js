import { createGlobalStyle } from "styled-components";
import { colors, fonts } from "./styleVariables";

const GlobalStyles = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: ${colors.background};
    color: ${colors.text};
    font-family: ${fonts.main};
  }
`;

export default GlobalStyles;
