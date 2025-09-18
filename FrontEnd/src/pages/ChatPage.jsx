import { useState } from "react";
import ChatSidebar from "../components/ChatSidebar";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";


export default function ChatPage() {
  const [currentChat, setCurrentChat] = useState(null);

  function handleNewMessage(chatId) {
    setCurrentChat(chatId); // set new chatId if a new chat was created
  }

  return (
    <div className="chat-page">
      <ChatSidebar currentChat={currentChat} onSelectChat={setCurrentChat} />
      <div className="chat-main">
        <ChatWindow chatId={currentChat} />
        <ChatInput chatId={currentChat} onNewMessage={handleNewMessage} />
      </div>
    </div>
  );
}
