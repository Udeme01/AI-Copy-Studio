import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  const { input } = await req.json();

  const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" });

  const result = await model.generateContent(
    `You write short, punchy e-commerce product descriptions. Write one for: ${input}`,
  );

  const text = result.response.text();

  return Response.json({ result: text });
}
