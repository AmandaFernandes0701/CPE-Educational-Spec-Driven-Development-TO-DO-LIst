import styled from "styled-components";
import { breakpoints, colors } from "../../styles/styleVariables";

export const PageWrapper = styled.div`
  display: flex;
  justify-content: center;
  min-height: 100vh;
  padding: 48px 16px;

  @media (max-width: ${breakpoints.mobile}) {
    padding: 24px 12px;
  }
`;

export const Container = styled.main`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 720px;
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 28px;
`;

export const Subtitle = styled.p`
  margin: 0;
  color: ${colors.textMuted};
`;

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 8px;
`;

export const ItemContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const ItemTitle = styled.span`
  overflow-wrap: anywhere;
  color: ${({ $done }) => ($done ? colors.textMuted : colors.text)};
  text-decoration: ${({ $done }) => ($done ? "line-through" : "none")};
`;

export const ItemMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: ${colors.textMuted};
`;

export const ItemDate = styled.span``;

export const ItemActions = styled.div`
  display: flex;
  gap: 4px;
`;

export const CenteredState = styled.div`
  display: flex;
  justify-content: center;
  padding: 48px 0;
`;
