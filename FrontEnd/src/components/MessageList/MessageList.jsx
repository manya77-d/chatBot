import React, { useEffect, useRef } from "react";
import ChatBubble from "../Common/ChatBubble";
import "./MessageList.css";

export default function MessageList({ messages }) {
  const ref = useRef();
  useEffect(() => {
    // scroll to bottom when messages change
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="messages" ref={ref}>
      {messages.map((m, i) => <ChatBubble key={i} role={m.role} content={m.content} />)}
    </div>
  );
}
