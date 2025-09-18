// simple localStorage wrapper for chats
const LS_KEY = "chatgpt_clone_chats_v1";

export function loadChats() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveChats(chats) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(chats));
  } catch { /* ignore */ }
}
