import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot' | 'agent';
  timestamp: Date;
  isTyping?: boolean;
}

const LiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m your Placemint assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatMode, setChatMode] = useState<'bot' | 'agent'>('bot');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    'How do I apply for jobs?',
    'Help with resume review',
    'Interview preparation tips',
    'Salary negotiation advice',
    'Technical support',
    'Connect with human agent'
  ];

  const botResponses: { [key: string]: string } = {
    'how do i apply for jobs': 'To apply for jobs on Placemint: 1) Browse our job listings 2) Click "Apply Now" on jobs you\'re interested in 3) Upload your resume and cover letter 4) Track your applications in your dashboard. Need help with any specific step?',
    'help with resume review': 'Our AI-powered Resume Reviewer can help! Go to Tools > Resume Reviewer to upload your resume and get instant feedback on formatting, content, and ATS compatibility. Would you like me to guide you there?',
    'interview preparation tips': 'Great question! Check out our Interview Prep Toolkit with 500+ practice questions, mock interviews, and company-specific experiences. You can find it in the Learning section. Want me to share some quick tips?',
    'salary negotiation advice': 'Use our Tax Calculator to understand your take-home salary, research market rates, and prepare your negotiation points. I can also connect you with our career mentors for personalized advice.',
    'technical support': 'I can help with technical issues! What specific problem are you experiencing? Common issues include login problems, profile updates, or application tracking.',
    'connect with human agent': 'I\'ll connect you with one of our human agents. Please wait a moment while I find an available representative...'
  };

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for exact matches first
    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    // Keyword-based responses
    if (lowerMessage.includes('job') || lowerMessage.includes('apply')) {
      return 'I can help you with job applications! You can browse our curated job listings, save jobs for later, and track your applications. What specific help do you need with jobs?';
    }
    
    if (lowerMessage.includes('resume')) {
      return 'For resume help, try our AI Resume Reviewer in the Tools section. It provides instant feedback on content, formatting, and ATS optimization. Would you like me to guide you there?';
    }
    
    if (lowerMessage.includes('interview')) {
      return 'Our Interview Prep Toolkit has everything you need! Practice questions, mock interviews, and real company experiences. Check it out in the Learning section.';
    }
    
    if (lowerMessage.includes('salary') || lowerMessage.includes('pay')) {
      return 'Use our Tax Calculator to understand your take-home salary and plan your finances. You can find it in the Learning section under Tools.';
    }
    
    if (lowerMessage.includes('community')) {
      return 'Join our active community! We have WhatsApp groups, LinkedIn community, Telegram channels, and Discord server. Check the Community page for links.';
    }
    
    if (lowerMessage.includes('course') || lowerMessage.includes('learn')) {
      return 'Explore our learning resources including DSA problems, career roadmaps, and courses. Visit the Learning section to get started!';
    }

    // Default response
    return 'I\'m here to help! You can ask me about job applications, resume reviews, interview preparation, salary calculations, or our learning resources. What would you like to know?';
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: chatMode === 'bot' ? generateBotResponse(inputText) : 'A human agent will respond to you shortly. Average response time is 2-3 minutes.',
        sender: chatMode,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);

      // If user wants to connect with agent
      if (inputText.toLowerCase().includes('human') || inputText.toLowerCase().includes('agent')) {
        setChatMode('agent');
        setTimeout(() => {
          const agentMessage: Message = {
            id: (Date.now() + 2).toString(),
            text: 'Hello! I\'m Sarah from the Placemint support team. I\'ve reviewed your conversation and I\'m here to help. What can I assist you with today?',
            sender: 'agent',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, agentMessage]);
        }, 3000);
      }
    }, 1000 + Math.random() * 2000);
  };

  const handleQuickReply = (reply: string) => {
    setInputText(reply);
    handleSendMessage();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-50 flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
      isMinimized ? 'w-80 h-16' : 'w-80 h-96'
    }`}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              {chatMode === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="font-medium">
                {chatMode === 'bot' ? 'Placemint Assistant' : 'Live Support'}
              </h3>
              <p className="text-xs opacity-80">
                {chatMode === 'bot' ? 'AI-powered help' : 'Human agent'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : message.sender === 'bot'
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                        : 'bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100'
                    }`}
                  >
                    <p>{message.text}</p>
                    <p className={`text-xs mt-1 opacity-70`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <div className="flex flex-wrap gap-1">
                  {quickReplies.slice(0, 3).map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LiveChat;