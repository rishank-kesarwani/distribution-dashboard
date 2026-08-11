import { useEffect, useState } from "react";
import api from "../services/api";
import { Lead } from "../types/Lead";

import {
    Box,
    Chip,
    Container,
    Paper,
    Typography,
} from "@mui/material";

import { DataGrid, GridColDef } from "@mui/x-data-grid";

interface Props {
  leads: any[];
}

const Dashboard = ({
  leads,
}: Props) => {

    const columns: GridColDef[] = [
        { field: "firstName", headerName: "First Name", flex: 1 },
        { field: "lastName", headerName: "Last Name", flex: 1 },
        { field: "email", headerName: "Email", flex: 1.5 },
        { field: "company", headerName: "Company", flex: 1 },
        { field: "budget", headerName: "Budget", flex: 1 },
        {
            field: "localStatus",
            headerName: "Local",
            flex: 1,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    color="success"
                    size="small"
                />
            ),
        },
        {
            field: "hubspotStatus",
            headerName: "HubSpot",
            flex: 1.4,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    color="warning"
                    size="small"
                />
            ),
        },
    ];

    const totalPipeline = leads.reduce(
        (sum, lead) => sum + (lead.pipelineValue || 0),
        0
    );

    return (
        <Container maxWidth="xl" sx={{ mt: 4 }}>

            <Typography
                variant="h4"
                sx={{ mb: 3 }}
            >
                Dashboard
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    gap: 2,
                    mb: 3,
                }}
            >

                <Paper sx={{ p: 3, flex: 1 }}>
                    <Typography variant="h6">
                        Total Leads
                    </Typography>

                    <Typography variant="h3">
                        {leads.length}
                    </Typography>
                </Paper>

                <Paper sx={{ p: 3, flex: 1 }}>
                    <Typography variant="h6">
                        Pipeline Value
                    </Typography>

                    <Typography variant="h3">
                        ${totalPipeline.toLocaleString()}
                    </Typography>
                </Paper>

                <Paper sx={{ p: 3, flex: 1 }}>
                    <Typography variant="h6">
                        HubSpot Router
                    </Typography>

                    <Chip
                        label="Pending Authentication"
                        color="warning"
                    />
                </Paper>

            </Box>

            <Paper sx={{ height: 500 }}>

                <DataGrid
                    rows={leads}
                    columns={columns}
                    getRowId={(row) => row.id!}
                    pageSizeOptions={[5, 10]}
                />

            </Paper>

        </Container>
    );
};

export default Dashboard;