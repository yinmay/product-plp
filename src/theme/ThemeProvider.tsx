"use client";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: "#C52318", dark: "#9F1D14", contrastText: "#fff" },
    secondary: { main: "#EE3124" },
    warning: { main: "#F78E1E" },
    background: { default: "#F8F8F8" },
    text: { primary: "#212121", secondary: "#616161" },
    divider: "#E5E5E5",
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Inter Variable", sans-serif',
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 42 } },
    },
    MuiRating: { styleOverrides: { root: { color: "#F59E0B" } } },
  },
});
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
