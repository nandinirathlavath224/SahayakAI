import React, { useState, useRef, useEffect } from "react";
import "./ChatAssistant.css";
import API_URL from "../config";

function ChatAssistant({ onBackHome }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("English");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const suggestions = [
    "Explain PM-KISAN scheme",
    "What scholarships are available?",
    "What documents are needed for government schemes?",
    "Tell me about women's welfare schemes"
  ];

  // Language codes for speech recognition and speech output
  const languageCodes = {
    English: "en-IN",
    Telugu: "te-IN",
    Hindi: "hi-IN"
  };

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  // Stop microphone and speech when leaving the component
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Start microphone speech recognition
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported. Please use Google Chrome."
      );
      return;
    }

    if (isListening || loading) return;

    const recognition = new SpeechRecognition();

    recognition.lang = languageCodes[language] || "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Microphone error:", event.error);

      if (event.error === "not-allowed") {
        alert(
          "Microphone permission denied. Please allow microphone access in Chrome."
        );
      } else if (event.error !== "no-speech") {
        alert("Speech recognition error: " + event.error);
      }

      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (error) {
      console.error("Unable to start microphone:", error);
      setIsListening(false);
    }
  };

  // Stop microphone recognition
  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  // Speak AI response aloud
  const speakMessage = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = languageCodes[language] || "en-IN";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = (event) => {
      console.error("Speech output error:", event.error);
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Stop spoken AI response
  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // Send message to Sahayak AI backend
  const sendMessage = async (text = input) => {
    const userMessage = text.trim();

    if (!userMessage || loading) return;

    if (isListening) {
      stopListening();
    }

    const updatedMessages = [
      ...messages,
      {
        role: "user",
        content: userMessage
      }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const history = messages.map((item) => ({
        role: item.role,
        content: item.content
      }));

      const response = await fetch(
       `${API_URL}/ai/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userMessage,
            history,
            language
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to get AI response."
        );
      }

     setMessages((previous) => [
  ...previous,
  {
    role: "assistant",
    content: data.reply
  }
]);

// Automatically speak the AI response
speakMessage(data.reply);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't connect to Sahayak AI. Please check whether the backend is running and try again."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  // Clear conversation
  const clearChat = () => {
    setMessages([]);
    setInput("");
    stopSpeaking();
    stopListening();
  };

  return (
    <div className="chat-page">

      {/* Header */}
      <header className="chat-header">

        <div className="chat-brand">
          <div className="chat-logo">S</div>

          <div>
            <h2>Sahayak AI</h2>
            <span>Government Benefits Assistant</span>
          </div>
        </div>

        <div className="chat-header-actions">

          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              stopSpeaking();
              stopListening();
            }}
            className="chat-language"
          >
            <option>English</option>
            <option>Telugu</option>
            <option>Hindi</option>
          </select>

          <button
            className="chat-clear-btn"
            onClick={clearChat}
          >
            Clear Chat
          </button>

          {onBackHome && (
            <button
              className="chat-back-btn"
              onClick={onBackHome}
            >
              ← Home
            </button>
          )}

        </div>
      </header>

      {/* Main Chat Area */}
      <main className="chat-main">

        <div className="chat-welcome">

          <div className="chat-welcome-icon">
            🤖
          </div>

          <h1>How can I help you today?</h1>

          <p>
            Ask me about government schemes, eligibility,
            benefits, required documents and application steps.
          </p>

        </div>

        {/* Suggested Questions */}
        {messages.length === 0 && (
          <div className="chat-suggestions">

            <h3>Suggested Questions</h3>

            <div className="suggestion-grid">

              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage(suggestion)}
                  disabled={loading}
                  className="suggestion-card"
                >
                  {suggestion}
                  <span>→</span>
                </button>
              ))}

            </div>

          </div>
        )}

        {/* Chat Messages */}
        <div className="chat-messages">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`chat-message ${
                message.role === "user"
                  ? "user-message"
                  : "assistant-message"
              }`}
            >

              <div className="message-avatar">
                {message.role === "user" ? "👤" : "🤖"}
              </div>

              <div className="message-content">

                <strong>
                  {message.role === "user"
                    ? "You"
                    : "Sahayak AI"}
                </strong>

                <p>{message.content}</p>

                {/* Voice Controls for AI Messages */}
                {message.role === "assistant" && (
                  <div className="chat-voice-actions">

                    <button
                      className="chat-listen-btn"
                      onClick={() => speakMessage(message.content)}
                    >
                      🔊 Listen
                    </button>

                    {isSpeaking && (
                      <button
                        className="chat-stop-btn"
                        onClick={stopSpeaking}
                      >
                        ⏹ Stop
                      </button>
                    )}

                  </div>
                )}

              </div>

            </div>
          ))}

          {/* AI Typing Indicator */}
          {loading && (
            <div className="chat-message assistant-message">

              <div className="message-avatar">
                🤖
              </div>

              <div className="message-content">

                <strong>Sahayak AI</strong>

                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>

            </div>
          )}

          <div ref={messagesEndRef} />

        </div>

      </main>

      {/* Chat Input Area */}
      <footer className="chat-input-area">

        <div className="chat-input-container">

          {/* Microphone Button */}
          <button
            className={`chat-mic-btn ${
              isListening ? "listening" : ""
            }`}
            onClick={
              isListening ? stopListening : startListening
            }
            disabled={loading}
            title={
              isListening
                ? "Stop listening"
                : "Speak your question"
            }
          >
            {isListening ? "🔴" : "🎤"}
          </button>

          {/* Text Input */}
          <textarea
            placeholder={
              isListening
                ? "Listening... Speak now"
                : "Ask anything about government schemes..."
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            rows="1"
            disabled={loading}
          />

          {/* Send Button */}
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="chat-send-btn"
          >
            ➤
          </button>

        </div>

        <p className="chat-disclaimer">
          Sahayak AI provides guidance, not official government
          approval or eligibility confirmation.
        </p>

      </footer>

    </div>
  );
}

export default ChatAssistant;