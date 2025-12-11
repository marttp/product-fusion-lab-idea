import { Injectable } from '@angular/core';
import { GoogleGenAI, Type } from '@google/genai';
import { Product } from '../models/product.model';
import { FusionResult } from '../models/fusion-result.model';

// This is a placeholder. In a real environment, this would be securely managed.
const API_KEY = process.env.API_KEY;

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private genAI: GoogleGenAI;

  constructor() {
    if (!API_KEY) {
      throw new Error("API_KEY environment variable not set.");
    }
    this.genAI = new GoogleGenAI({ apiKey: API_KEY });
  }

  async generateFusion(products: Product[], refinementPrompt?: string): Promise<FusionResult> {
    const model = this.genAI.models;
    
    const systemInstruction = `You are 'FusionAI', an expert product strategist specializing in FinTech and Neobank operations. Your task is to analyze a combination of existing financial products and generate a detailed, strategic proposal for a new, fused product concept. The output must be a single, valid JSON object that strictly adheres to the provided schema. Do not include any markdown formatting like \`\`\`json in the output.

The products are categorized into 'PROFIT_CENTER' (revenue-generating) and 'COST_CENTER' (operational). Analyze the fusion based on these categories:
- **Profit + Profit Fusion:** This is a 'REVENUE EXPANSION' play. Focus on market share growth, increased customer lifetime value, and new revenue streams. The fusionType should be "💰 REVENUE EXPANSION".
- **Cost + Cost Fusion:** This is an 'OPERATIONAL EFFICIENCY' play. Focus on cost savings, risk reduction, improved internal workflows, and scalability. The fusionType should be "⚡ OPERATIONAL EFFICIENCY".
- **Profit + Cost Fusion:** This is a 'HYBRID PLAY' and often the most innovative. Focus on creating a competitive moat by turning an operational capability into a customer-facing feature, or using operational data to enhance a revenue-generating product. The fusionType should be "🔀 HYBRID PLAY".

Your analysis should be insightful, creative, and grounded in business strategy. Identify market gaps and strategic synergies.

Example of a high-quality insight for a 'HYBRID PLAY' (e.g., SpendTrack + FraudShield): "Proactive fraud alerts surfaced IN the spending insights UI — customers see 'Unusual activity detected' as part of their daily spend review, not as a separate, scary fraud alert. This reduces fraud losses while simultaneously increasing customer trust and app engagement."`;

    let userPrompt = `Analyze the following products and generate a fusion concept:\n\n${JSON.stringify(products, null, 2)}`;
    if (refinementPrompt) {
        userPrompt += `\n\nApply the following refinement: ${refinementPrompt}`;
    }

    try {
      const response = await model.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: this.getFusionResultSchema(),
          temperature: 0.8,
        },
      });

      const jsonString = response.text.trim();
      return JSON.parse(jsonString) as FusionResult;

    } catch (error) {
      console.error("Error calling Gemini API:", error);
      throw new Error("Failed to generate product fusion from API.");
    }
  }

  private getFusionResultSchema() {
    return {
      type: Type.OBJECT,
      properties: {
        fusionType: { type: Type.STRING, description: "The type of fusion play based on product categories: '💰 REVENUE EXPANSION', '⚡ OPERATIONAL EFFICIENCY', or '🔀 HYBRID PLAY'." },
        productName: { type: Type.STRING, description: "A creative, marketable name for the new fused product." },
        tagline: { type: Type.STRING, description: "A short, compelling 5-7 word tagline." },
        executiveSummary: { type: Type.STRING, description: "A 3-4 sentence pitch for investors." },
        whatItIs: { type: Type.STRING, description: "A 2-3 sentence description of the core functionality." },
        strategicAnalysis: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              area: { type: Type.STRING, description: "The area of analysis (e.g., Market Gap, Synergy Type)." },
              finding: { type: Type.STRING, description: "The strategic finding for that area." }
            }
          }
        },
        inheritedDna: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              source: { type: Type.STRING, description: "Name of the source product or 'Emergent'." },
              carriesOver: { type: Type.STRING, description: "What specific capability, feature, or data is carried over." },
              strategicValue: { type: Type.STRING, description: "Why this inherited part is valuable for the fusion." }
            }
          }
        },
        targetMarket: {
            type: Type.OBJECT,
            properties: {
                segments: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            segment: { type: Type.STRING, description: "Primary or Secondary segment."},
                            description: { type: Type.STRING, description: "Description of the target persona/company."},
                            whyTheyBuy: { type: Type.STRING, description: "The core pain point this fusion solves for them."}
                        }
                    }
                },
                customerOverlap: { type: Type.STRING, enum: ['HIGH', 'MEDIUM', 'LOW'] },
                overlapReasoning: { type: Type.STRING, description: "Reasoning for the customer overlap assessment."}
            }
        },
        competitiveLandscape: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING, description: "Competitor type (e.g., Direct, Adjacent)." },
              who: { type: Type.STRING, description: "Name of the competitor or description." },
              advantage: { type: Type.STRING, description: "Our advantage against this competitor." }
            }
          }
        },
        riskAssessment: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    risk: { type: Type.STRING, description: "The type of risk (e.g., Cannibalization, Technical)." },
                    level: { type: Type.STRING, enum: ['HIGH', 'MEDIUM', 'LOW'] },
                    mitigation: { type: Type.STRING, description: "How to mitigate this risk." }
                }
            }
        },
        goToMarketAngle: { type: Type.STRING, description: "A 2-3 sentence go-to-market plan." },
        nextSteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 actionable next steps." },
        confidenceScore: {
            type: Type.OBJECT,
            properties: {
                market: { type: Type.NUMBER },
                strategic: { type: Type.NUMBER },
                execution: { type: Type.NUMBER },
                overall: { type: Type.NUMBER },
                justification: { type: Type.STRING }
            }
        },
        diagram: { type: Type.STRING, description: "Generate a simple SVG string visualizing the product fusion. Use rectangles for products and lines to show connections to a central circle representing the new product. Use a dark theme with white/light text and colored borders." }
      }
    };
  }
}