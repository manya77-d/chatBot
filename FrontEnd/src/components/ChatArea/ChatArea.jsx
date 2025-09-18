import React from "react";
import Header from "../Common/Header";
import MessageList from "../MessageList/MessageList";
import Composer from "../Composer/Composer";
import "./ChatArea.css";

export default function ChatArea({
  chat,
  onSendMessage,
  sending
}) {
  if (!chat) {
    return (
      <main className="chat-area empty">
        <div className="empty-inner">
          <h2>Welcome to ChatGPT Clone</h2>
          <p>Click "New chat" to start a conversation. Messages are stored locally in your browser.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="chat-area">
      <Header title={chat.title || "Chat"} />
      <MessageList messages={chat.messages} />
      <Composer onSend={onSendMessage} sending={sending} />
    </main>
  );
}
