/* eslint-disable no-unused-vars */
import React from "react";
import "./Sidebar.css";
import { v4 as uuidv4 } from "uuid";

export default function Sidebar({ chats, activeChatId, onNewChat, onSelectChat, onDeleteChat }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <button className="new-chat-btn" onClick={onNewChat}>＋ New chat</button>
      </div>

      <div className="history">
        {chats.length === 0 && <div className="no-chats">No conversations yet — start a new chat.</div>}
        {chats.map(chat => (
          <div
            key={chat.id}
            className={`history-item ${chat.id === activeChatId ? "active" : ""}`}
            onClick={() => onSelectChat(chat.id)}
          >
            <div className="history-title">{chat.title || "Untitled chat"}</div>
            <button className="del-btn" onClick={(e) => { e.stopPropagation(); onDeleteChat(chat.id); }}>✕</button>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <small>ChatGPT Clone — UI Only</small>
      </div>
    </aside>
  );
}
