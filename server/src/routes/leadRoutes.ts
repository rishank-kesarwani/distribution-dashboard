import { Router } from "express";
import { Lead } from "../database/database.js";
import { syncLeadToHubSpot } from "../services/hubspotService.js";

const router = Router();

const getPipelineValue = (budget: string) => {
  switch (budget) {
    case "Under $10k":
      return 5000;
    case "$10k-$50k":
      return 30000;
    default:
      return 70000;
  }
};

router.post("/", async (req, res) => {
  const { firstName, lastName, email, company, budget } = req.body;

  if (!firstName || !lastName || !email || !company || !budget) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const pipelineValue = getPipelineValue(budget);

  try {
    const lead = await Lead.create({
      firstName,
      lastName,
      email,
      company,
      budget,
      pipelineValue,
      localStatus: "Saved",
      hubspotStatus: "Pending Authentication",
    });

    // Mock HubSpot Sync
    const hubspotResponse = await syncLeadToHubSpot({
      firstName,
      lastName,
      email,
      company,
      budget,
    });

    res.status(201).json({
      success: true,
      id: lead.id,
      hubspot: hubspotResponse,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error saving lead" });
  }
});

router.get("/", async (_req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching leads" });
  }
});

export default router;