import React, { useState } from 'react';
import { MessageCircle, Plus, Send, Brain, Sparkles, Users, Clock, ArrowLeft } from 'lucide-react';

const SmartTeamChatApp = () => {
  const [currentScreen, setCurrentScreen] = useState('chatList');
  const [selectedChat, setSelectedChat] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [showSmartReply, setShowSmartReply] = useState(false);
  const [showIcebreaker, setShowIcebreaker] = useState(false);
  const [newChatParticipant, setNewChatParticipant] = useState('');
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Project Alpha Team",
      lastMessage: "Great work on the presentation!",
      time: "2:30 PM",
      participants: 5,
      messages: [
        { id: 1, sender: "Sarah", message: "Hey everyone! The client meeting went really well.", time: "2:15 PM", isMe: false },
        { id: 2, sender: "Mike", message: "That's awesome! What was their feedback?", time: "2:20 PM", isMe: false },
        { id: 3, sender: "You", message: "They loved the new design concepts and want to move forward with the project.", time: "2:25 PM", isMe: true },
        { id: 4, sender: "Sarah", message: "Great work on the presentation!", time: "2:30 PM", isMe: false }
      ]
    },
    {
      id: 2,
      name: "Marketing Strategy",
      lastMessage: "Let's schedule a follow-up call",
      time: "1:45 PM",
      participants: 3,
      messages: [
        { id: 1, sender: "Emma", message: "I've analyzed the campaign performance data", time: "1:30 PM", isMe: false },
        { id: 2, sender: "You", message: "What are the key insights?", time: "1:35 PM", isMe: true },
        { id: 3, sender: "Emma", message: "CTR improved by 23%, but we need to work on conversion", time: "1:40 PM", isMe: false },
        { id: 4, sender: "David", message: "Let's schedule a follow-up call", time: "1:45 PM", isMe: false }
      ]
    },
    {
      id: 3,
      name: "Development Updates",
      lastMessage: "API integration is complete",
      time: "12:30 PM",
      participants: 4,
      messages: [
        { id: 1, sender: "Alex", message: "Working on the authentication module", time: "12:00 PM", isMe: false },
        { id: 2, sender: "You", message: "How's the progress looking?", time: "12:15 PM", isMe: true },
        { id: 3, sender: "Alex", message: "API integration is complete", time: "12:30 PM", isMe: false }
      ]
    }
  ]);

  const styles = {
    container: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      height: '100vh',
      margin: 0,
      padding: 0,
      backgroundColor: '#f8fafc'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '20px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      borderRadius: '0 0 20px 20px'
    },
    headerTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logo: {
      width: '40px',
      height: '40px',
      background: 'linear-gradient(135deg, #ff6b6b, #feca57)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    },
    title: {
      fontSize: '24px',
      fontWeight: '700',
      margin: 0,
      textShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    newChatBtn: {
      background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
      color: 'white',
      border: 'none',
      padding: '12px 20px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(238, 90, 36, 0.3)'
    },
    chatList: {
      flex: 1,
      overflowY: 'auto',
      padding: '20px 0'
    },
    chatItem: {
      backgroundColor: 'white',
      margin: '0 20px 16px 20px',
      padding: '20px',
      borderRadius: '16px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      border: '1px solid #f1f5f9'
    },
    chatItemContent: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    chatAvatar: {
      width: '50px',
      height: '50px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '16px'
    },
    chatInfo: {
      flex: 1
    },
    chatName: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1e293b',
      margin: '0 0 4px 0'
    },
    lastMessage: {
      fontSize: '14px',
      color: '#64748b',
      margin: 0
    },
    chatMeta: {
      textAlign: 'right',
      color: '#94a3b8',
      fontSize: '12px'
    },
    chatWindow: {
      height: '100vh',
      backgroundColor: 'white',
      display: 'flex',
      flexDirection: 'column'
    },
    chatHeader: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '20px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    },
    chatHeaderLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    backBtn: {
      background: 'rgba(255,255,255,0.2)',
      border: 'none',
      borderRadius: '10px',
      padding: '8px',
      cursor: 'pointer',
      color: 'white',
      transition: 'all 0.3s ease'
    },
    chatHeaderRight: {
      display: 'flex',
      gap: '12px'
    },
    aiBtn: {
      padding: '10px 16px',
      borderRadius: '10px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.3s ease'
    },
    summarizeBtn: {
      background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
    },
    smartReplyBtn: {
      background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
    },
    aiPanel: {
      background: 'linear-gradient(135deg, #f0f9ff, #e0e7ff)',
      padding: '20px 24px',
      borderBottom: '1px solid #e2e8f0'
    },
    aiCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '16px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      border: '1px solid #f1f5f9'
    },
    aiHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '12px',
      fontSize: '14px',
      fontWeight: '600'
    },
    aiSummary: {
      color: '#3b82f6'
    },
    aiReply: {
      color: '#8b5cf6'
    },
    aiContent: {
      color: '#475569',
      fontSize: '14px',
      lineHeight: '1.5'
    },
    smartReplies: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      marginTop: '12px'
    },
    smartReplyOption: {
      width: '100%',
      textAlign: 'left',
      padding: '12px',
      backgroundColor: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    messagesContainer: {
      flex: 1,
      overflowY: 'auto',
      padding: '24px',
      backgroundColor: '#f8fafc'
    },
    messageWrapper: {
      display: 'flex',
      marginBottom: '16px'
    },
    messageWrapperMe: {
      justifyContent: 'flex-end'
    },
    messageWrapperOther: {
      justifyContent: 'flex-start'
    },
    message: {
      maxWidth: '70%',
      padding: '12px 16px',
      borderRadius: '16px',
      fontSize: '14px',
      lineHeight: '1.4'
    },
    messageMe: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      borderBottomRightRadius: '4px'
    },
    messageOther: {
      backgroundColor: 'white',
      color: '#1e293b',
      border: '1px solid #f1f5f9',
      borderBottomLeftRadius: '4px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
    },
    messageSender: {
      fontSize: '12px',
      fontWeight: '600',
      marginBottom: '4px',
      opacity: 0.8
    },
    messageTime: {
      fontSize: '11px',
      marginTop: '4px',
      opacity: 0.7
    },
    messageInput: {
      backgroundColor: 'white',
      borderTop: '1px solid #f1f5f9',
      padding: '20px 24px'
    },
    inputContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    input: {
      flex: 1,
      padding: '12px 16px',
      border: '2px solid #f1f5f9',
      borderRadius: '12px',
      fontSize: '14px',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    sendBtn: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      padding: '12px',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
    },
    newChatContainer: {
      height: '100vh',
      backgroundColor: '#f8fafc',
      display: 'flex',
      flexDirection: 'column'
    },
    newChatContent: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    },
    newChatCard: {
      width: '100%',
      maxWidth: '400px',
      backgroundColor: 'white',
      borderRadius: '20px',
      padding: '32px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      border: '1px solid #f1f5f9'
    },
    newChatHeader: {
      textAlign: 'center',
      marginBottom: '32px'
    },
    newChatLogo: {
      width: '60px',
      height: '60px',
      background: 'linear-gradient(135deg, #ff6b6b, #feca57)',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px auto',
      boxShadow: '0 8px 20px rgba(255, 107, 107, 0.3)'
    },
    newChatTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 8px 0'
    },
    newChatSubtitle: {
      fontSize: '14px',
      color: '#64748b',
      margin: 0
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '8px'
    },
    textInput: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #f1f5f9',
      borderRadius: '12px',
      fontSize: '14px',
      outline: 'none',
      transition: 'all 0.3s ease',
      boxSizing: 'border-box'
    },
    icebreakerBtn: {
      width: '100%',
      background: 'linear-gradient(135deg, #ff6b6b, #feca57)',
      color: 'white',
      border: 'none',
      padding: '14px 20px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      marginBottom: '16px',
      boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)'
    },
    icebreakerPanel: {
      background: 'linear-gradient(135deg, #fef3f3, #fff7ed)',
      borderRadius: '12px',
      padding: '16px',
      border: '1px solid #fed7d7',
      marginBottom: '16px'
    },
    icebreakerCard: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '16px',
      border: '1px solid #f1f5f9',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
    },
    icebreakerText: {
      color: '#374151',
      fontSize: '14px',
      marginBottom: '12px',
      lineHeight: '1.5'
    },
    icebreakerActions: {
      display: 'flex',
      gap: '8px'
    },
    icebreakerActionBtn: {
      fontSize: '12px',
      padding: '6px 12px',
      borderRadius: '16px',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    startChatBtn: {
      width: '100%',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      padding: '14px 20px',
      borderRadius: '12px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
    },
    startChatBtnDisabled: {
      background: '#cbd5e1',
      cursor: 'not-allowed',
      boxShadow: 'none'
    }
  };

  const ChatListScreen = () => (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTitle}>
          <div style={styles.logo}>
            <MessageCircle size={20} />
          </div>
          <h1 style={styles.title}>Smart Team Chat</h1>
        </div>
        <button
          style={styles.newChatBtn}
          onClick={() => setCurrentScreen('newChat')}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(238, 90, 36, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 12px rgba(238, 90, 36, 0.3)';
          }}
        >
          <Plus size={16} />
          New Chat
        </button>
      </div>

      <div style={styles.chatList}>
        {chats.map((chat) => (
          <div
            key={chat.id}
            style={styles.chatItem}
            onClick={() => {
              setSelectedChat(chat);
              setCurrentScreen('chatWindow');
              setShowSummary(false);
              setShowSmartReply(false);
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
              e.currentTarget.style.borderColor = '#e2e8f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
              e.currentTarget.style.borderColor = '#f1f5f9';
            }}
          >
            <div style={styles.chatItemContent}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={styles.chatAvatar}>
                  <Users size={20} color="white" />
                </div>
                <div style={styles.chatInfo}>
                  <h3 style={styles.chatName}>{chat.name}</h3>
                  <p style={styles.lastMessage}>{chat.lastMessage}</p>
                </div>
              </div>
              <div style={styles.chatMeta}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                  <Clock size={12} />
                  <span style={{ marginLeft: '4px' }}>{chat.time}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Users size={12} />
                  <span style={{ marginLeft: '4px' }}>{chat.participants}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ChatWindowScreen = () => (
    <div style={styles.chatWindow}>
      <div style={styles.chatHeader}>
        <div style={styles.chatHeaderLeft}>
          <button
            style={styles.backBtn}
            onClick={() => setCurrentScreen('chatList')}
            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
          >
            <ArrowLeft size={20} />
          </button>
          <div style={styles.chatAvatar}>
            <Users size={20} color="white" />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>{selectedChat?.name}</h2>
            <p style={{ margin: 0, fontSize: '14px', opacity: 0.8 }}>{selectedChat?.participants} participants</p>
          </div>
        </div>
        <div style={styles.chatHeaderRight}>
          <button
            style={{
              ...styles.aiBtn,
              ...styles.summarizeBtn,
              ...(showSummary ? { transform: 'translateY(-1px)', boxShadow: '0 6px 16px rgba(59, 130, 246, 0.4)' } : {})
            }}
            onClick={() => {
              setShowSummary(!showSummary);
              setShowSmartReply(false);
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 6px 16px rgba(59, 130, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              if (!showSummary) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
              }
            }}
          >
            <Brain size={16} />
            Summarize
          </button>
          <button
            style={{
              ...styles.aiBtn,
              ...styles.smartReplyBtn,
              ...(showSmartReply ? { transform: 'translateY(-1px)', boxShadow: '0 6px 16px rgba(139, 92, 246, 0.4)' } : {})
            }}
            onClick={() => {
              setShowSmartReply(!showSmartReply);
              setShowSummary(false);
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 6px 16px rgba(139, 92, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              if (!showSmartReply) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(139, 92, 246, 0.3)';
              }
            }}
          >
            <Sparkles size={16} />
            Smart Reply
          </button>
        </div>
      </div>

      {(showSummary || showSmartReply) && (
        <div style={styles.aiPanel}>
          {showSummary && (
            <div style={styles.aiCard}>
              <div style={{ ...styles.aiHeader, ...styles.aiSummary }}>
                <Brain size={16} />
                AI Thread Summary
              </div>
              <div style={styles.aiContent}>
                The team discussed a successful client meeting for Project Alpha. The client loved the new design concepts and approved moving forward. The team celebrated the positive feedback and presentation quality.
              </div>
            </div>
          )}
          {showSmartReply && (
            <div style={styles.aiCard}>
              <div style={{ ...styles.aiHeader, ...styles.aiReply }}>
                <Sparkles size={16} />
                Smart Reply Suggestions
              </div>
              <div style={styles.smartReplies}>
                {[
                  "Fantastic! When should we kick off the next phase?",
                  "Great teamwork everyone! Let's celebrate this win 🎉",
                  "I'll prepare the project timeline for the next meeting."
                ].map((reply, index) => (
                  <button
                    key={index}
                    style={styles.smartReplyOption}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#f1f5f9';
                      e.target.style.borderColor = '#cbd5e1';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#f8fafc';
                      e.target.style.borderColor = '#e2e8f0';
                    }}
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div style={styles.messagesContainer}>
        {selectedChat?.messages.map((message) => (
          <div
            key={message.id}
            style={{
              ...styles.messageWrapper,
              ...(message.isMe ? styles.messageWrapperMe : styles.messageWrapperOther)
            }}
          >
            <div
              style={{
                ...styles.message,
                ...(message.isMe ? styles.messageMe : styles.messageOther)
              }}
            >
              {!message.isMe && (
                <div style={styles.messageSender}>{message.sender}</div>
              )}
              <div>{message.message}</div>
              <div style={styles.messageTime}>{message.time}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.messageInput}>
        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Type your message..."
            style={styles.input}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea';
              e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#f1f5f9';
              e.target.style.boxShadow = 'none';
            }}
          />
          <button
            style={styles.sendBtn}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
            }}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );

  const NewChatScreen = () => (
    <div style={styles.newChatContainer}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        borderBottom: '1px solid #e5e7eb',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        <button
          onClick={() => setCurrentScreen('chatList')}
          style={{
            padding: '8px',
            borderRadius: '10px',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <ArrowLeft size={20} color="#374151" />
        </button>
        <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: 0 }}>
          Start New Chat
        </h2>
      </div>

      {/* Content */}
      <div style={styles.newChatContent}>
        <div style={styles.newChatCard}>
          <div style={styles.newChatHeader}>
            <div style={styles.newChatLogo}>
              <MessageCircle size={28} color="white" />
            </div>
            <h3 style={styles.newChatTitle}>Create New Chat</h3>
            <p style={styles.newChatSubtitle}>Start a conversation with your team members</p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={styles.label}>Participant Name</label>
            <input
              type="text"
              value={newChatParticipant}
              onChange={(e) => setNewChatParticipant(e.target.value)}
              placeholder="Enter participant name..."
              style={styles.textInput}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#f1f5f9';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <button
            onClick={() => setShowIcebreaker(!showIcebreaker)}
            style={styles.icebreakerBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(255, 107, 107, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 107, 107, 0.3)';
            }}
          >
            <Sparkles size={18} />
            Generate Icebreaker
          </button>

          {showIcebreaker && (
            <div style={styles.icebreakerPanel}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Sparkles size={16} color="#9333ea" />
                <span style={{ fontWeight: '600', color: '#9333ea' }}>AI Icebreaker Suggestion</span>
              </div>
              <div style={styles.icebreakerCard}>
                <p style={styles.icebreakerText}>
                  "Hi there! I hope you're having a great week. I wanted to reach out about the upcoming project collaboration. Looking forward to working together and combining our expertise to create something amazing! ✨"
                </p>
                <div style={styles.icebreakerActions}>
                  <button style={{ ...styles.icebreakerActionBtn, backgroundColor: '#ede9fe', color: '#6d28d9' }}>
                    Use This Message
                  </button>
                  <button style={{ ...styles.icebreakerActionBtn, backgroundColor: '#f3f4f6', color: '#374151' }}>
                    Generate Another
                  </button>
                </div>
              </div>
            </div>
          )}

          <button
            disabled={!newChatParticipant.trim()}
            style={{
              ...styles.startChatBtn,
              ...(!newChatParticipant.trim() ? styles.startChatBtnDisabled : {})
            }}
            onClick={() => {
              if (newChatParticipant.trim()) {
                const newChat = {
                  id: chats.length + 1,
                  name: newChatParticipant,
                  lastMessage: "Chat started",
                  time: "Now",
                  participants: 2,
                  messages: [
                    {
                      id: 1,
                      sender: "You",
                      message: showIcebreaker
                        ? "Hi there! I hope you're having a great week. I wanted to reach out about the upcoming project collaboration. Looking forward to working together and combining our expertise to create something amazing! ✨"
                        : "Hello!",
                      time: "Now",
                      isMe: true
                    }
                  ]
                };
                setChats([newChat, ...chats]);
                setSelectedChat(newChat);
                setNewChatParticipant('');
                setShowIcebreaker(false);
                setCurrentScreen('chatWindow');
              }
            }}
          >
            Start Chat
          </button>
        </div>
      </div>
    </div>
  );


  return (
    <div className="font-sans">
      {currentScreen === 'chatList' && <ChatListScreen />}
      {currentScreen === 'chatWindow' && <ChatWindowScreen />}
      {currentScreen === 'newChat' && <NewChatScreen />}
    </div>
  );
};

export default SmartTeamChatApp;