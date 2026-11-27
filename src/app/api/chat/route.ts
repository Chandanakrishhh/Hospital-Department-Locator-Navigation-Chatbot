import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { buildSystemPrompt } from "@/lib/system-prompt";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Basic validation
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Messages array is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Cap conversation length to control cost
    const recentMessages = messages.slice(-12);

    const result = await streamText({
      model: google(process.env.GOOGLE_MODEL as string),
      system: buildSystemPrompt(),
      messages: recentMessages,
      temperature: 0.4,
      maxTokens: 2000,
    });

    // Return a streaming response that the Vercel AI SDK client can consume
    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error("Chat API error:", error);

    // Friendly error for the client
    return new Response(
      JSON.stringify({
        error:
          error?.message?.includes("API key")
            ? "Google API key is missing or invalid. Please check your .env.local file."
            : "Something went wrong while generating a reply. Please try again.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
