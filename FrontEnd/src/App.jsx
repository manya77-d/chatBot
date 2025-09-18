import React, { useEffect, useState, useCallback } from "react";
import "./index.css";
import Sidebar from "./components/Sidebar/Sidebar";
import ChatArea from "./components/ChatArea/ChatArea";
import { loadChats, saveChats } from "./utils/storage";
import { v4 as uuidv4 } from "uuid";
import { sendMessageToAssistant } from "./api/chatApi";

export default function App() {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const loaded = loadChats();
    setChats(loaded);
    if (loaded.length > 0) setActiveChatId(loaded[0].id);
  }, []);

  useEffect(() => {
    saveChats(chats);
  }, [chats]);

  // create new chat
  const createNewChat = useCallback(() => {
    const newChat = {
      id: uuidv4(),
      title: "New chat",
      messages: []
    };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  }, []);

  const selectChat = (id) => setActiveChatId(id);

  const deleteChat = (id) => {
    setChats(prev => prev.filter(c => c.id !== id));
    if (id === activeChatId) {
      const remaining = chats.filter(c => c.id !== id);
      setActiveChatId(remaining.length ? remaining[0].id : null);
    }
  };

  // send message
  const onSendMessage = async (text) => {
    if (!activeChatId) createNewChat();
    setSending(true);

    // add user message
    setChats(prev => prev.map(c =>
      c.id === activeChatId ? { ...c, messages: [...c.messages, { role: "user", content: text }] } : c
    ));

    try {
      const activeChat = chats.find(c => c.id === activeChatId) || null;
      const messagesForApi = (activeChat ? activeChat.messages : []).concat({ role: "user", content: text });

      const assistantReply = await sendMessageToAssistant(messagesForApi);

      // add assistant message
      setChats(prev => prev.map(c =>
        c.id === activeChatId ? { ...c, messages: [...c.messages, assistantReply] } : c
      ));
    } catch (err) {
      setChats(prev => prev.map(c =>
        c.id === activeChatId ? {
          ...c,
          messages: [...c.messages, { role: "assistant", content: "Error: failed to get reply from AI." }]
        } : c
      ));
    } finally {
      setSending(false);
    }
  };

  const activeChat = chats.find(c => c.id === activeChatId) || null;

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={createNewChat}
        onSelectChat={selectChat}
        onDeleteChat={deleteChat}
      />
      <ChatArea
        chat={activeChat}
        onSendMessage={onSendMessage}
        sending={sending}
      />
    </div>
  );
}
