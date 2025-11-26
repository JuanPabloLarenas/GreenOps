import { GoogleGenAI, Type } from "@google/genai";
import { Resource, EmissionStats, SchedulerResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to clean JSON string if necessary (though using schema reduces this need)
const cleanJson = (text: string) => {
  return text.replace(/```json/g, '').replace(/```/g, '').trim();
};

export const analyzeEmissions = async (resources: Resource[]): Promise<EmissionStats> => {
  if (resources.length === 0) {
    return {
      totalCo2Grams: 0,
      equivalencyTrees: 0,
      equivalencyMiles: 0,
      recommendations: ["Add resources to calculate your footprint."]
    };
  }

  const model = "gemini-2.5-flash";
  const prompt = `
    Analyze the estimated monthly carbon emissions for the following cloud resources:
    ${JSON.stringify(resources)}

    Provide a realistic estimation of the Total Monthly CO2e in grams.
    Also calculate:
    1. Equivalent number of trees needed to sequester this amount in a year.
    2. Equivalent miles driven in an average gas car.
    3. Three specific, actionable GreenOps recommendations to reduce this footprint (e.g., spot instances, rightsizing, specific region shifting).
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalCo2Grams: { type: Type.NUMBER },
            equivalencyTrees: { type: Type.NUMBER },
            equivalencyMiles: { type: Type.NUMBER },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const result = JSON.parse(cleanJson(response.text || '{}'));
    return result as EmissionStats;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback mock data in case of error to prevent app crash
    return {
      totalCo2Grams: 0,
      equivalencyTrees: 0,
      equivalencyMiles: 0,
      recommendations: ["Could not calculate emissions. Please verify API Key."]
    };
  }
};

export const getCarbonAwareSchedule = async (
  region: string,
  jobDurationHours: number,
  jobType: string
): Promise<SchedulerResult> => {
  const model = "gemini-2.5-flash";
  const prompt = `
    Act as a Carbon Aware Scheduler using simulated real-time grid intensity data.
    Location: ${region}
    Job Type: ${jobType}
    Duration: ${jobDurationHours} hours.

    Task:
    1. Generate a 24-hour forecast (starting from now, assume current time is 09:00 AM local) of grid carbon intensity (gCO2/kWh) for this region. Consider typical patterns (e.g., solar availability in day, wind, fossil fuel peaking).
    2. Identify the top 3 best start times to run this job to minimize carbon impact.

    Return JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            location: { type: Type.STRING },
            forecast: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hour: { type: Type.STRING },
                  intensity: { type: Type.NUMBER },
                  rating: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
                }
              }
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  startTime: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  savedEmissionPercent: { type: Type.NUMBER }
                }
              }
            }
          }
        }
      }
    });

    const result = JSON.parse(cleanJson(response.text || '{}'));
    return result as SchedulerResult;

  } catch (error) {
    console.error("Gemini Scheduler Error:", error);
    return {
      location: region,
      forecast: [],
      recommendations: []
    };
  }
};