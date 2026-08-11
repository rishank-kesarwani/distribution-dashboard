import { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  CssBaseline,
  Toolbar,
  Typography,
} from "@mui/material";

import api from "./services/api";
import LeadForm from "./pages/LeadForm";
import Dashboard from "./pages/Dashboard";

function App() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const { data } = await api.get("/api/leads");
    setLeads(data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  return (
    <>
      <CssBaseline />

      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Lead Distribution Portal
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <LeadForm
          fetchLeads={fetchLeads}
        />

        <Dashboard
          leads={leads}
        />
      </Box>
    </>
  );
}
export default App;