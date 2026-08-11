import axios from "axios";

const HUBSPOT_TOKEN = process.env.HUBSPOT_ACCESS_TOKEN;

export const syncLeadToHubSpot = async (lead) => {
  try {
    if (!HUBSPOT_TOKEN) {
      return {
        success: false,
        status: "Pending Authentication",
        message: "HubSpot Access Token not configured",
      };
    }

    // This is where the real API call will go.
    // Keeping it commented because the sandbox token has expired.

    /*
    const response = await axios.post(
      "https://api.hubapi.com/crm/v3/objects/contacts",
      {
        properties: {
          firstname: lead.firstName,
          lastname: lead.lastName,
          email: lead.email,
          company: lead.company,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${HUBSPOT_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    return {
      success: true,
      status: "Synced",
      hubspotId: response.data.id,
    };
    */

    return {
      success: false,
      status: "Pending Authentication",
      message: "Developer Sandbox token expired",
    };
  } catch (error) {
    return {
      success: false,
      status: "Failed",
      message: "HubSpot synchronization failed",
    };
  }
};