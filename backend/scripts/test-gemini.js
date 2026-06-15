import { GoogleGenerativeAI } from '@google/generative-ai';
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
async function run() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("hello");
    console.log("gemini-1.5-flash success:", result.response.text());
  } catch (e) { console.error("gemini-1.5-flash err:", e.message); }
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent("hello");
    console.log("gemini-pro success:", result.response.text());
  } catch (e) { console.error("gemini-pro err:", e.message); }
}
run();
