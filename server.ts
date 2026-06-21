import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality, Type } from "@google/genai";

dotenv.config();

// Standard CARSS simulated databases in memory
let simulatedDB = {
  business: null as any,
  ceo: null as any,
  branches: [] as any[],
  departments: [] as any[],
  blueprint: null as string | null,
  theme: null as string | null,
  catalog_items: [] as any[],
  is_activated: false,
  current_step: 1,
};

let auditLogs: any[] = [
  {
    id: "LOG-INIT",
    event_type: "SYSTEM_ONLINE",
    actor: "SuperAdmin",
    resource_type: "PLATFORM_GOVERNANCE",
    payload: "CARSS Operating System is online under Supreme Authority governance.",
    created_at: new Date().toISOString(),
  }
];

// Initialize GoogleGenAI SDK safely
const getGenAI = (): GoogleGenAI => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is required but missing.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const app = express();
const PORT = 3000;

// Set body parser margins for base64 media uploads
app.use(express.json({ limit: "15mb" }));

// 1. Core CARSS State API and Reset Endpoints
app.get("/api/carss/state", (req, res) => {
  res.json({ state: simulatedDB, logs: auditLogs });
});

app.post("/api/carss/step", (req, res) => {
  const { step, data } = req.body;
  simulatedDB.current_step = step;

  if (step === 2 && data?.business) {
    simulatedDB.business = {
      ...data.business,
      id: "BUS-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      is_active: true,
      created_at: new Date().toISOString()
    };
    auditLogs.push({
      id: "LOG-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      event_type: "BUSINESS_CREATION",
      actor: "SuperAdmin",
      resource_type: "businesses",
      payload: `Business '${simulatedDB.business.name}' created in city '${simulatedDB.business.city}' under blueprint logic.`,
      created_at: new Date().toISOString(),
    });
  } else if (step === 3 && data?.ceo) {
    simulatedDB.ceo = {
      ...data.ceo,
      id: "STAFF-CEO",
      role: "ceo",
      is_active: true,
      is_verified: true,
    };
    auditLogs.push({
      id: "LOG-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      event_type: "CEO_ASSIGNMENT",
      actor: "SuperAdmin",
      resource_type: "staff_profiles",
      payload: `CEO profile '${simulatedDB.ceo.full_name}' invited and verified via administrative allocation. PIN configured.`,
      created_at: new Date().toISOString(),
    });
  } else if (step === 4 && data) {
    if (data.branches) simulatedDB.branches = data.branches;
    if (data.departments) simulatedDB.departments = data.departments;
    
    auditLogs.push({
      id: "LOG-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      event_type: "ORGANIZATION_CONFIGURED",
      actor: simulatedDB.ceo?.full_name || "CEO",
      resource_type: "branches_and_departments",
      payload: `Branches [${simulatedDB.branches.map(b => b.name).join(", ")}] and Departments [${simulatedDB.departments.map(d => d.name).join(", ")}] structured.`,
      created_at: new Date().toISOString(),
    });
  } else if (step === 5 && data?.blueprint) {
    simulatedDB.blueprint = data.blueprint;
    auditLogs.push({
      id: "LOG-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      event_type: "BLUEPRINT_SELECTED",
      actor: simulatedDB.ceo?.full_name || "CEO",
      resource_type: "user_onboarding_state",
      payload: `Hospitality blueprint configured to '${data.blueprint.toUpperCase()} BLUEPRINT'. Core menu handlers activated.`,
      created_at: new Date().toISOString(),
    });
  } else if (step === 6 && data?.theme) {
    simulatedDB.theme = data.theme;
    auditLogs.push({
      id: "LOG-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      event_type: "THEME_SELECTED",
      actor: simulatedDB.ceo?.full_name || "CEO",
      resource_type: "user_onboarding_state",
      payload: `Branding design theme set to '${data.theme.toUpperCase()}' matching aesthetic engine expectations.`,
      created_at: new Date().toISOString(),
    });
  } else if (step === 7 && data) {
    if (data.catalog_items) simulatedDB.catalog_items = data.catalog_items;
    simulatedDB.is_activated = true;

    auditLogs.push({
      id: "LOG-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      event_type: "CATALOG_INITIALIZED",
      actor: simulatedDB.ceo?.full_name || "CEO",
      resource_type: "unified_product_catalog",
      payload: `Simulated inventory loaded with ${simulatedDB.catalog_items.length} initial items linked to global catalog schema.`,
      created_at: new Date().toISOString(),
    });

    auditLogs.push({
      id: "LOG-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      event_type: "DEPLOYMENT_ACTIVATED",
      actor: "SuperAdmin",
      resource_type: "business_status",
      payload: `DEPLOYMENT CERTIFICATION COMPLETED. Business '${simulatedDB.business?.name}' is now active on the supreme CARSS network!`,
      created_at: new Date().toISOString(),
    });
  }

  res.json({ state: simulatedDB, logs: auditLogs });
});

app.post("/api/carss/reset", (req, res) => {
  simulatedDB = {
    business: null,
    ceo: null,
    branches: [],
    departments: [],
    blueprint: null,
    theme: null,
    catalog_items: [],
    is_activated: false,
    current_step: 1,
  };
  auditLogs = [
    {
      id: "LOG-RESET",
      event_type: "SYSTEM_ONLINE",
      actor: "SuperAdmin",
      resource_type: "PLATFORM_GOVERNANCE",
      payload: "CARSS Operating System reset completed. Back to baseline supreme configuration.",
      created_at: new Date().toISOString(),
    }
  ];
  res.json({ state: simulatedDB, logs: auditLogs });
});

// 2. Gemini Logo/Menu Analysis with Image Understanding (gemini-3.1-pro-preview)
app.post("/api/carss/analyze-logo", async (req, res) => {
  try {
    const { base64Data, mimeType } = req.body;
    if (!base64Data) {
      return res.status(400).json({ error: "Missing base64Data for image interpretation" });
    }

    const ai = getGenAI();

    const imagePart = {
      inlineData: {
        mimeType: mimeType || "image/png",
        data: base64Data,
      },
    };

    const textPart = {
      text: "Based on this uploaded business file (logo, icon, photo, menu list, or signage description), analyze the branding archetype and category. Extract or suggest exactly 4 high-quality premium starter menu items or inventory listing items suitable for this specific business type. Give a recommended hospitality visual theme matching this identity. Return the response as a clean JSON object according to the requested response schema.",
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brandName: { type: Type.STRING, description: "Branding suggestion or identified business name" },
            visualAesthetic: { type: Type.STRING, description: "Identified style or branding color system recommendations" },
            recommendedTheme: { type: Type.STRING, description: "Suggested theme (Classic, Modern, Luxury, Executive, Dark Mode)" },
            starterCatalogList: {
              type: Type.ARRAY,
              description: "Four premium menu or product catalog proposals matching this branding",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Specific human name of item (e.g., Spicy Goat Pepper Soup, Premium Hennessy)" },
                  description: { type: Type.STRING, description: "Aesthetic culinary or luxury description" },
                  price: { type: Type.INTEGER, description: "Pricing estimation in Nigerian Naira (e.g. 8500, 15000)" },
                  category: { type: Type.STRING, description: "Appropriate classification category (e.g. Drinks, Grills, Traditional)" },
                  current_stock: { type: Type.INTEGER, description: "Initial operational stockpile count (e.g. 20, 15)" },
                },
                required: ["name", "description", "price", "category", "current_stock"]
              }
            }
          },
          required: ["brandName", "visualAesthetic", "recommendedTheme", "starterCatalogList"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedResponse);
  } catch (err: any) {
    console.error("Gemini Analyze Error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze logo" });
  }
});

// 3. Text to Speech Welcome Generator (gemini-3.1-flash-tts-preview)
app.post("/api/carss/generate-welcome-speech", async (req, res) => {
  try {
    const { ceoName, businessName } = req.body;
    if (!ceoName || !businessName) {
      return res.status(400).json({ error: "Missing arguments (ceoName, businessName)" });
    }

    const ai = getGenAI();

    const welcomeScript = `Say warmly and authoritatively: Welcome, Chef and CEO ${ceoName}, to the supreme CARSS network. Your hospitality business, ${businessName}, is now certified active. Arrive. Exhale. No Stories. Verified command active.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: welcomeScript }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Zephyr' }, // 'Zephyr' voice provides an elegant greeting
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error("No audio payload returned from TTS model");
    }

    res.json({ audioData: base64Audio });
  } catch (err: any) {
    console.error("Gemini TTS Error:", err);
    res.status(500).json({ error: err.message || "Failed to compile text to speech welcome" });
  }
});

// 4. Vite Dev Server & Static Asset Routing
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[CARSS OS Launcher] Online under supreme authority. Running on port ${PORT}`);
  });
}

startServer();
