import prisma from "@/lib/database";
import { inngest } from "./client";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";

const google = createGoogleGenerativeAI();

export const execute = inngest.createFunction(
  { id: "execute-ai" }, // typo fixed
  { event: "execute/ai" },
  async ({ event, step }) => {

    await step.sleep("pretend", "5s");
    const result = await step.run("gemini-generate-text", async () => {
      const { text } = await generateText({
        model: google("gemini-2.5-flash"),
        system: "You are a helpful assistant.",
        prompt: "What is 2 + 2?",
      });

      return text;
    });

    return { result };
  }
);
