import React from "react";
import "./ChatBubble.css";

export default function ChatBubble({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={`bubble-row ${isUser ? "user" : "assistant"}`}>
      {!isUser && <div className="avatar">🤖</div>}
      <div className="bubble">
        <pre className="bubble-text">{content}</pre>
      </div>
      {isUser && <div className="avatar user-avatar">🧑</div>}
    </div>
  );
}
