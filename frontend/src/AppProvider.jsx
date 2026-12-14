import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConfigProvider } from "antd";
import { ToastContainer } from "react-toastify";
import { Todos } from "./pages";
import GlobalStyles from "./styles/GlobalStyles";
import { colors, fonts } from "./styles/styleVariables";

const queryClient = new QueryClient();

export default function AppProvider() {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: colors.primary,
            fontFamily: fonts.main,
            borderRadius: 8,
          },
        }}
      >
        <GlobalStyles />
        <Todos />
        <ToastContainer position='bottom-right' autoClose={3000} />
      </ConfigProvider>
    </QueryClientProvider>
  );
}
