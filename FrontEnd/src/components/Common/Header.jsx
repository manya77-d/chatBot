import React from "react";
import "./Header.css";

export default function Header({ title }) {
  return (
    <div className="chat-header">
      <div className="header-left">
        <div className="title">{title || "Chat"}</div>
      </div>
      <div className="header-right">
        <button className="top-btn">Clear</button>
      </div>
    </div>
  );
}
