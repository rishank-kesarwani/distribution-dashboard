import { useState } from "react";
import {
    Box,
    Button,
    Container,
    MenuItem,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import api from "../services/api";

interface Props {
  fetchLeads: () => Promise<void>;
}

const LeadForm = ({
  fetchLeads,
}: Props) => {
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        budget: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const submitLead = async () => {
        if (
            !form.firstName ||
            !form.lastName ||
            !form.email ||
            !form.company ||
            !form.budget
        ) {
            alert("Please fill all fields");
            return;
        }

        try {
            setLoading(true);

            await api.post("/api/leads", form);
            await fetchLeads();
            alert("Lead submitted successfully");

            setForm({
                firstName: "",
                lastName: "",
                email: "",
                company: "",
                budget: "",
            });
        } catch (err) {
            console.error(err);
            alert("Unable to submit lead");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper sx={{ p:4, mb:5 }}>
                    <Container maxWidth="md" sx={{ mt: 5 }}>
            <Paper sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>
                    Lead Distribution Portal
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                    }}
                >

                    <TextField
                        label="First Name"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Last Name"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Corporate Email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Company Name"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        select
                        label="Estimated Budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        fullWidth
                    >
                        <MenuItem value="Under $10k">
                            Under $10k
                        </MenuItem>

                        <MenuItem value="$10k-$50k">
                            $10k-$50k
                        </MenuItem>

                        <MenuItem value="Greater than $50k">
                            Greater than $50k
                        </MenuItem>
                    </TextField>

                    <Button
                        variant="contained"
                        size="large"
                        onClick={submitLead}
                        disabled={loading}
                    >
                        {loading ? "Submitting..." : "Submit Lead"}
                    </Button>

                </Box>
            </Paper>
        </Container>
        </Paper>

    );
};

export default LeadForm;