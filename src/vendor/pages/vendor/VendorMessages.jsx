import React, { useState, useEffect, useRef } from "react";

function VendorMessages() {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      customer: "Kavitha",
      avatar: "👩",
      order: "ORD001",
      unread: 2,
      messages: [
        {
          sender: "customer",
          text: "Hello! Is my chocolate cake available?",
          time: "10:30 AM",
        },
        {
          sender: "vendor",
          text: "Yes! Your chocolate cake is available.",
          time: "10:32 AM",
        },
        {
          sender: "customer",
          text: "Can I receive it tomorrow?",
          time: "10:35 AM",
        },
      ],
    },
    {
      id: 2,
      customer: "Priya",
      avatar: "👩‍🦰",
      order: "ORD003",
      unread: 0,
      messages: [
        {
          sender: "customer",
          text: "I would like to order a red velvet cake.",
          time: "09:15 AM",
        },
        {
          sender: "vendor",
          text: "Thank you! We can prepare it for you.",
          time: "09:20 AM",
        },
      ],
    },
    {
      id: 3,
      customer: "Nimal",
      avatar: "👨",
      order: "ORD002",
      unread: 1,
      messages: [
        {
          sender: "customer",
          text: "Can I change my cupcake delivery address?",
          time: "Yesterday",
        },
      ],
    },
    {
      id: 4,
      customer: "Divya",
      avatar: "👩",
      order: "ORD005",
      unread: 0,
      messages: [
        {
          sender: "customer",
          text: "Thank you for the delicious donuts!",
          time: "Yesterday",
        },
        {
          sender: "vendor",
          text: "Thank you for shopping with DESERTO!",
          time: "Yesterday",
        },
      ],
    },
  ]);

  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const messagesEndRef = useRef(null);

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId
  );

  const filteredConversations = conversations.filter((conversation) =>
    conversation.customer.toLowerCase().includes(search.toLowerCase())
  );

  const totalUnread = conversations.reduce(
    (total, conversation) => total + conversation.unread,
    0
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [selectedConversation?.messages]);

  const selectConversation = (id) => {
    setSelectedId(id);

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  };

  const sendMessage = (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    const message = {
      sender: "vendor",
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [...conversation.messages, message],
            }
          : conversation
      )
    );

    setNewMessage("");
  };

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #F9D5E5",
    borderRadius: "20px",
    boxShadow: "0 4px 15px rgba(201,79,114,.07)",
  };

  return (
    <div className="deserto-messages">

      <style>{`
        .deserto-messages {
          min-height: 100vh;
          padding: 30px 4%;
          background: #FFF0F6;
          font-family: 'Segoe UI', sans-serif;
          color: #42142C;
        }

        .messages-heading {
          margin-bottom: 25px;
        }

        .messages-heading h1 {
          color: #C94F72;
          font-size: 28px;
          margin: 0 0 8px;
        }

        .messages-heading p {
          color: #777;
          margin: 0;
        }

        .message-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 22px;
        }

        .message-summary-card {
          background: white;
          border: 1px solid #F9D5E5;
          border-radius: 17px;
          padding: 18px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 15px #e9b6c733;
        }

        .message-summary-card p {
          color: #777;
          margin: 0 0 7px;
        }

        .message-summary-card h2 {
          color: #C94F72;
          margin: 0;
          font-size: 25px;
        }

        .message-layout {
          display: grid;
          grid-template-columns: 320px minmax(0, 1fr);
          min-height: 620px;
          background: white;
          border: 1px solid #F9D5E5;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 15px #e9b6c733;
        }

        .conversation-sidebar {
          border-right: 1px solid #F5E1E7;
          padding: 20px;
          background: white;
        }

        .conversation-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 17px;
        }

        .conversation-title h2 {
          color: #C94F72;
          font-size: 20px;
          margin: 0;
        }

        .conversation-count {
          background: #FCE0EF;
          color: #C91C68;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
        }

        .customer-search {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #F8C8D4;
          border-radius: 10px;
          outline: none;
          margin-bottom: 18px;
          font-size: 13px;
        }

        .conversation-item {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 13px 10px;
          border-radius: 13px;
          margin-bottom: 8px;
          cursor: pointer;
          border: 1px solid transparent;
          transition: .2s;
        }

        .conversation-item:hover {
          background: #FFF5F9;
        }

        .conversation-item.active {
          background: #FCE8F1;
          border-color: #F8C8D4;
        }

        .customer-avatar {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border-radius: 50%;
          background: #FCE0EF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
        }

        .conversation-content {
          flex: 1;
          min-width: 0;
        }

        .conversation-name {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 5px;
        }

        .conversation-name strong {
          color: #42142C;
          font-size: 14px;
        }

        .conversation-preview {
          color: #888;
          font-size: 12px;
          margin: 6px 0 0;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .unread-badge {
          background: #E91E78;
          color: white;
          border-radius: 50%;
          min-width: 21px;
          height: 21px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: bold;
        }

        .chat-area {
          display: flex;
          flex-direction: column;
          min-width: 0;
          background: #FFFAFC;
        }

        .chat-header {
          background: white;
          padding: 17px 22px;
          border-bottom: 1px solid #F5E1E7;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .chat-customer {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .chat-customer h3 {
          color: #C94F72;
          margin: 0;
          font-size: 17px;
        }

        .chat-customer p {
          color: #888;
          font-size: 12px;
          margin: 5px 0 0;
        }

        .online-status {
          color: #159B58;
          font-size: 12px;
          white-space: nowrap;
        }

        .chat-messages {
          flex: 1;
          padding: 25px;
          min-height: 350px;
          max-height: 440px;
          overflow-y: auto;
        }

        .message-row {
          display: flex;
          margin-bottom: 20px;
        }

        .message-row.vendor {
          justify-content: flex-end;
        }

        .message-bubble {
          max-width: 72%;
          padding: 13px 16px;
          border-radius: 15px;
          box-shadow: 0 2px 7px #00000008;
        }

        .message-bubble.customer {
          background: white;
          border: 1px solid #F5E1E7;
          color: #444;
          border-bottom-left-radius: 4px;
        }

        .message-bubble.vendor {
          background: linear-gradient(135deg, #E989A8, #E91E78);
          color: white;
          border-bottom-right-radius: 4px;
        }

        .message-text {
          font-size: 14px;
          line-height: 1.6;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .message-time {
          font-size: 10px;
          text-align: right;
          margin: 7px 0 0;
          opacity: .75;
        }

        .chat-input-area {
          padding: 17px 20px;
          background: white;
          border-top: 1px solid #F5E1E7;
        }

        .chat-form {
          display: flex;
          gap: 10px;
        }

        .chat-form input {
          flex: 1;
          min-width: 0;
          padding: 14px;
          border: 1px solid #F8C8D4;
          border-radius: 11px;
          outline: none;
          font-size: 14px;
        }

        .chat-form input:focus,
        .customer-search:focus {
          border-color: #E989A8;
          box-shadow: 0 0 0 3px #FCE8F1;
        }

        .send-button {
          background: #E91E78;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 11px;
          cursor: pointer;
          font-weight: 700;
        }

        .send-button:hover {
          background: #C91C68;
        }

        .chat-note {
          background: #F8C8D4;
          color: #8D3D58;
          padding: 15px 20px;
          border-radius: 13px;
          margin-top: 22px;
          font-size: 13px;
        }

        .empty-chat {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #888;
          text-align: center;
          padding: 25px;
        }

        @media(max-width: 850px) {
          .message-layout {
            grid-template-columns: 260px minmax(0, 1fr);
          }
        }

        @media(max-width: 650px) {
          .deserto-messages {
            padding: 20px 3%;
          }

          .message-summary {
            grid-template-columns: 1fr;
          }

          .message-layout {
            grid-template-columns: 1fr;
          }

          .conversation-sidebar {
            border-right: none;
            border-bottom: 1px solid #F5E1E7;
          }

          .chat-messages {
            min-height: 300px;
            padding: 18px;
          }

          .message-bubble {
            max-width: 85%;
          }

          .messages-heading h1 {
            font-size: 23px;
          }

          .send-button {
            padding: 12px;
          }
        }
      `}</style>

      {/* Heading */}

      <div className="messages-heading">
        <h1>Customer Messages 💬</h1>
        <p>
          Communicate with customers and manage their enquiries.
        </p>
      </div>

      {/* Summary Cards */}

      <div className="message-summary">

        <div className="message-summary-card">
          <div>
            <p>Total Conversations</p>
            <h2>{conversations.length}</h2>
          </div>
          <span style={{ fontSize: 30 }}>💬</span>
        </div>

        <div className="message-summary-card">
          <div>
            <p>Unread Messages</p>
            <h2>{totalUnread}</h2>
          </div>
          <span style={{ fontSize: 30 }}>🔔</span>
        </div>

        <div className="message-summary-card">
          <div>
            <p>Active Customers</p>
            <h2>{conversations.length}</h2>
          </div>
          <span style={{ fontSize: 30 }}>👥</span>
        </div>

      </div>

      {/* Chat Layout */}

      <div className="message-layout">

        {/* Conversation Sidebar */}

        <div className="conversation-sidebar">

          <div className="conversation-title">
            <h2>Conversations</h2>

            <span className="conversation-count">
              {conversations.length}
            </span>
          </div>

          <input
            className="customer-search"
            type="text"
            placeholder="🔍 Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredConversations.map((conversation) => {
            const lastMessage =
              conversation.messages[conversation.messages.length - 1];

            return (
              <div
                key={conversation.id}
                className={`conversation-item ${
                  selectedId === conversation.id ? "active" : ""
                }`}
                onClick={() => selectConversation(conversation.id)}
              >

                <div className="customer-avatar">
                  {conversation.avatar}
                </div>

                <div className="conversation-content">

                  <div className="conversation-name">
                    <strong>{conversation.customer}</strong>

                    {conversation.unread > 0 && (
                      <span className="unread-badge">
                        {conversation.unread}
                      </span>
                    )}
                  </div>

                  <p className="conversation-preview">
                    {lastMessage.text}
                  </p>

                  <p style={{
                    fontSize: 10,
                    color: "#B28A9A",
                    margin: "5px 0 0",
                  }}>
                    Order #{conversation.order}
                  </p>

                </div>

              </div>
            );
          })}

          {filteredConversations.length === 0 && (
            <p style={{
              textAlign: "center",
              color: "#888",
              padding: 20,
              fontSize: 13,
            }}>
              No customers found.
            </p>
          )}

        </div>

        {/* Chat Area */}

        <div className="chat-area">

          {selectedConversation ? (
            <>

              {/* Chat Header */}

              <div className="chat-header">

                <div className="chat-customer">

                  <div className="customer-avatar">
                    {selectedConversation.avatar}
                  </div>

                  <div>
                    <h3>{selectedConversation.customer}</h3>

                    <p>
                      Order #{selectedConversation.order}
                    </p>
                  </div>

                </div>

                <span className="online-status">
                  ● Customer
                </span>

              </div>

              {/* Messages */}

              <div className="chat-messages">

                <div style={{
                  textAlign: "center",
                  marginBottom: 25,
                }}>
                  <span style={{
                    background: "#FCE8F1",
                    color: "#C94F72",
                    padding: "7px 14px",
                    borderRadius: 20,
                    fontSize: 11,
                  }}>
                    DESERTO Customer Support
                  </span>
                </div>

                {selectedConversation.messages.map((message, index) => (
                  <div
                    key={index}
                    className={`message-row ${
                      message.sender === "vendor" ? "vendor" : "customer"
                    }`}
                  >

                    <div className={`message-bubble ${
                      message.sender === "vendor" ? "vendor" : "customer"
                    }`}>

                      <p className="message-text">
                        {message.text}
                      </p>

                      <p className="message-time">
                        {message.time}
                        {message.sender === "vendor" ? " ✓✓" : ""}
                      </p>

                    </div>

                  </div>
                ))}

                <div ref={messagesEndRef} />

              </div>

              {/* Message Input */}

              <div className="chat-input-area">

                <form
                  className="chat-form"
                  onSubmit={sendMessage}
                >

                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />

                  <button
                    type="submit"
                    className="send-button"
                    disabled={!newMessage.trim()}
                    style={{
                      opacity: newMessage.trim() ? 1 : 0.6,
                    }}
                  >
                    Send ➤
                  </button>

                </form>

                <p style={{
                  color: "#AAA",
                  fontSize: 11,
                  margin: "9px 0 0",
                }}>
                  Press Send to reply to your customer.
                </p>

              </div>

            </>
          ) : (

            <div className="empty-chat">
              <span style={{ fontSize: 55 }}>💬</span>
              <h3>Select a Conversation</h3>
              <p>Choose a customer from the list to start chatting.</p>
            </div>

          )}

        </div>

      </div>

      {/* Information */}

      <div className="chat-note">
        💡 <b>Customer Support Tip:</b> Reply to customer enquiries promptly
        and provide clear order and delivery information.
      </div>

    </div>
  );
}

export default VendorMessages;