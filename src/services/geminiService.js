import axios from "axios";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
// Default to a model that is available for the v1 generateContent API.
// You can override this with VITE_GEMINI_MODEL if you want to use another.
const GEMINI_MODEL =
  import.meta.env.VITE_GEMINI_MODEL || "gemini-1.5-flash";

// Use the v1 endpoint, which supports current Gemini models.
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1/models/${GEMINI_MODEL}:generateContent`;

if (!GEMINI_API_KEY) {
  // eslint-disable-next-line no-console
  console.warn("VITE_GEMINI_API_KEY is not set. Trip generation will fail.");
}

const TRIP_SCHEMA_EXAMPLE = JSON.stringify(
  {
    tripOverview: "Short overview string",
    dailyPlan: [
      {
        day: 1,
        theme: "Theme of the day",
        activities: [
          {
            time: "9:00 AM - 11:00 AM",
            activity: "Activity title",
            description: "Short description",
            location: "Place name",
            estimatedCost: "Approximate cost in local currency or 'Free'",
          },
        ],
      },
    ],
    estimatedTotalBudget: "Estimated total cost for the trip",
    travelTips: ["Short tip 1", "Short tip 2"],
  },
  null,
  2,
);

function cleanJsonString(raw) {
  if (typeof raw !== "string") return raw;
  let text = raw.trim();

  // Remove Markdown fences if present.
  if (text.startsWith("```")) {
    const firstNewline = text.indexOf("\n");
    text = text.slice(firstNewline + 1);
    const lastFence = text.lastIndexOf("```");
    if (lastFence !== -1) {
      text = text.slice(0, lastFence);
    }
  }

  return text.trim();
}

function coerceToTripShape(obj) {
  if (!obj || typeof obj !== "object") {
    return {
      tripOverview: "",
      dailyPlan: [],
      estimatedTotalBudget: "",
      travelTips: [],
    };
  }

  const safeDailyPlan = Array.isArray(obj.dailyPlan)
    ? obj.dailyPlan.map((day, index) => ({
        day:
          typeof day?.day === "number"
            ? day.day
            : typeof index === "number"
              ? index + 1
              : 1,
        theme: typeof day?.theme === "string" ? day.theme : "",
        activities: Array.isArray(day?.activities)
          ? day.activities.map((act) => ({
              time: typeof act?.time === "string" ? act.time : "",
              activity: typeof act?.activity === "string" ? act.activity : "",
              description:
                typeof act?.description === "string" ? act.description : "",
              location: typeof act?.location === "string" ? act.location : "",
              estimatedCost:
                typeof act?.estimatedCost === "string"
                  ? act.estimatedCost
                  : "",
            }))
          : [],
      }))
    : [];

  return {
    tripOverview:
      typeof obj.tripOverview === "string" ? obj.tripOverview : "",
    dailyPlan: safeDailyPlan,
    estimatedTotalBudget:
      typeof obj.estimatedTotalBudget === "string"
        ? obj.estimatedTotalBudget
        : "",
    travelTips: Array.isArray(obj.travelTips)
      ? obj.travelTips.filter((tip) => typeof tip === "string")
      : [],
  };
}

export async function generateTripPlan({
  destination,
  days,
  budget,
  style,
  interests,
}) {
  if (!GEMINI_API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }

  const safeDestination = destination?.trim();
  if (!safeDestination) {
    throw new Error("Destination is required.");
  }

  const safeDays = Number(days) || 1;
  const cappedDays = Math.min(Math.max(safeDays, 1), 5);

  const interestsText = Array.isArray(interests)
    ? interests.join(", ")
    : interests || "";

  const userPrompt = `
You are an expert travel planner.

Create a detailed, realistic, and walkable travel itinerary.

Destination: ${safeDestination}
Number of days (max 5): ${cappedDays}
Budget level: ${budget || "not specified"}
Travel style: ${style || "not specified"}
Interests: ${interestsText || "not specified"}

Requirements:
- Prioritize efficient routes and minimize backtracking.
- Mix popular highlights with a few local, lesser-known spots.
- Mention realistic travel times between activities.
- Use budget level to guide activity and food choices.

Return ONLY valid JSON in exactly this shape, no extra keys, markdown, or explanation:

${TRIP_SCHEMA_EXAMPLE}
`.trim();

  try {
    const response = await axios.post(
      GEMINI_ENDPOINT,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: userPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.9,
          top_p: 0.95,
          top_k: 40,
          max_output_tokens: 2048,
        },
      },
      {
        params: {
          key: GEMINI_API_KEY,
        },
      },
    );

    const text =
      response?.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const cleaned = cleanJsonString(text);

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Failed to parse Gemini JSON:", err, cleaned);
      throw new Error("Failed to parse AI response. Please try again.");
    }

    return coerceToTripShape(parsed);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Gemini API error:", error);

    if (error.response?.status === 401 || error.response?.status === 403) {
      throw new Error(
        "AI service is unauthorized. Please check your Gemini API key configuration.",
      );
    }

    throw new Error(
      error.response?.data?.error?.message ||
        "Something went wrong while generating your trip. Please try again.",
    );
  }
}
