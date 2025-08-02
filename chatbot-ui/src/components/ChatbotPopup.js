import React, { useState, useRef, useEffect } from "react";

const ChatbotPopup = () => {
  // Popup open state and visibility control (for animation)
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Stores chat messages and current input value
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Used to show loading dots when waiting for reply
  const [loading, setLoading] = useState(false);

  // Session ID can be used to separate users or sessions
  const sessionId = "user-001";

  // Reference to auto-scroll to the latest message
  const messagesEndRef = useRef(null);

  // Auto-scroll + Escape key listener
  useEffect(() => {
    // Smooth scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

    // Close on Escape
    const handleEsc = (e) => {
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [messages, loading]);

  // Send message to backend and handle bot response
  const sendMessage = async () => {
    if (input.trim() === "") return;

    const userMessage = { text: input, fromUser: true };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, sessionId }),
      });

      const data = await res.json();
      const botMessage = { text: data.reply, fromUser: false };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Frontend error:", error);
      setMessages((prev) => [
        ...prev,
        { text: "⚠️ Failed to reach backend.", fromUser: false },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Allow sending message with Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  // Show popup
  const handleOpen = () => {
    setIsVisible(true);
    setTimeout(() => setIsOpen(true), 10);
  };

  // Hide popup
  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  return (
    // 🔽 Mobile-responsive positioning (adjusts for small screens)
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-50">
      {/* === Chat Popup Window === */}
      {isVisible && (
        <div
          className={`relative w-full max-w-sm h-[85vh] sm:h-96 bg-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ${
            isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          {/* Floating Close Button (💬 icon) */}
          <button
            onClick={handleClose}
            className="absolute -top-5 -left-5 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
          >
            💬
          </button>

          {/* Header */}
          <div className="bg-blue-600 text-white p-4 font-bold text-lg rounded-t-2xl">
            AI Assistant
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.fromUser ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-lg max-w-[75%] text-sm ${
                    msg.fromUser
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing dots */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 px-3 py-2 rounded-lg text-sm text-gray-600 flex space-x-1">
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-100">.</span>
                  <span className="animate-bounce delay-200">.</span>
                </div>
              </div>
            )}

            {/* Scroll anchor */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input + Send */}
          <div className="p-3 border-t flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 border rounded-lg px-3 py-2 text-sm outline-none"
              placeholder="Type your message..."
            />
            <button
              onClick={sendMessage}
              className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              disabled={loading}
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* === Open Button (when closed) === */}
      {!isVisible && (
        <button
          onClick={handleOpen}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
        >
          💬
        </button>
      )}
    </div>
  );
};

export default ChatbotPopup;
