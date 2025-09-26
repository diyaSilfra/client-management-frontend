import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Layout from "./components/Layout/Layout";
import ClientList from "./components/ClientList/ClientList";
import EditClient from "./components/EditClient/EditClient";
import AddClient from "./components/AddCient/AddClient";
import { ClientContextProvider } from "./contexts/ClientContext";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3b82f6",
      dark: "#1e40af",
      light: "#60a5fa",
    },
    secondary: {
      main: "#6b7280",
      dark: "#4b5563",
      light: "#9ca3af",
    },
    background: {
      default: "#f5f7fa",
    },
  },
  typography: {
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    h4: {
      fontWeight: 600,
      color: "#1f2937",
    },
    h5: {
      fontWeight: 600,
      color: "#1f2937",
    },
    h6: {
      fontWeight: 500,
      color: "#374151",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
          border: "1px solid #e5e7eb",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            fontSize: "0.875rem",
          },
          "& .MuiInputLabel-root": {
            fontSize: "0.875rem",
            fontWeight: 500,
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ClientContextProvider>
        <Router>
          <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<ClientList />} />
                <Route path="add-client" element={<AddClient />} />
                <Route path="edit-client/:id" element={<EditClient />} />
              </Route>
            </Routes>
          </Box>
        </Router>
      </ClientContextProvider>
    </ThemeProvider>
  );
}

export default App;
