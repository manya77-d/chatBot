import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import axios from "axios";

export default function useChatSocket(activeChatId) {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const s = io("http://localhost:3000", {
      withCredentials: true,
    });

    s.on("connect", () => console.log("Socket connected:", s.id));

    s.on("ai-response", (data) => {
      if (data.chatId === activeChatId) {
        setMessages((prev) => [...prev, { role: "model", content: data.content, _id: Date.now() }]);
      }
    });

    setSocket(s);

    return () => s.disconnect();
  }, []);

  useEffect(() => {
    if (!activeChatId) return;

    // Fetch messages for this chat
    axios.get(`http://localhost:3000/api/chat/messages/${activeChatId}`, { withCredentials: true })
      .then(res => setMessages(res.data.messages))
      .catch(err => console.error(err));
  }, [activeChatId]);

  const sendMessage = (chatId, content) => {
    if (!socket || !chatId) return;

    const message = { _id: Date.now(), role: "user", content };
    setMessages((prev) => [...prev, message]);

    socket.emit("ai-message", { chat: chatId, content });
  };

  const createChat = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/chat",
        { title: `New Chat ${Date.now()}` },
        { withCredentials: true }
      );
      return res.data.chat;
    } catch (err) {
      console.error(err);
    }
  };

  return { messages, sendMessage, createChat };
}
