import React, { useState } from "react";
import "./Composer.css";

export default function Composer({ onSend, sending }) {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <form className="composer" onSubmit={submit}>
      <textarea
        className="composer-input"
        placeholder="Send a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
      />
      <div className="composer-actions">
        <button type="submit" className="send-btn" disabled={sending}>{sending ? "Sending..." : "Send"}</button>
      </div>
    </form>
  );
}
