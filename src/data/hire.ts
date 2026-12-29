import { PROFILE } from "./profile";

export const whatsapp = (text: string) => `https://wa.me/917093221536?text=${encodeURIComponent(text)}`;
export const email = (subject: string) => `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}`;

export const HIRE_LINKS = {
  whatsapp: whatsapp("Hi Rajaram, I need a website."),
  email: email("Working together"),
  call: whatsapp("Hi Rajaram, I would like to book a free 15-minute call. These times work for me: "),
};

export const SERVICES = [
  { title: "Website", text: "A fast site for your business, with bookings and payments if you need them.", tools: "Next.js, Tailwind CSS, Razorpay", time: "7–14 days" },
  { title: "Dashboard", text: "One place for your orders, staff, and customers, each with their own access.", tools: "Next.js, TypeScript, PostgreSQL", time: "2–4 weeks" },
  { title: "AI chatbot / RAG", text: "Answers from your own documents, with the source shown.", tools: "RAG, vector search, LLM APIs", time: "Agreed on the call" },
  { title: "ML model", text: "Image classification and other models, from cleaning the data to testing the result.", tools: "PyTorch, TensorFlow, scikit-learn", time: "Agreed on the call" },
  { title: "Android app", text: "An app for your customers, connected to your backend and payments.", tools: "Kotlin, Jetpack Compose, Node.js", time: "Agreed on the call" },
];

export const STEPS = [
  { title: "Send a message", text: "Tell me what you need in a few lines, on WhatsApp or by email." },
  { title: "Plan it on a call", text: "We agree on the scope, the time, and the price before any work starts." },
  { title: "I build it and put it live", text: "You see working versions along the way, then I launch it." },
];
