// src/api/chatApi.js

export async function sendMessageToAssistant(messages) {
  try {
    const res = await fetch("http://localhost:5000/api/chat", {  // make sure your backend route is /api/chat
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Failed to get reply");

    return data; // { role: "assistant", content: "..." }
  } catch (err) {
    console.error(err);
    return { role: "assistant", content: "Error: failed to get reply from AI." };
  }
}
