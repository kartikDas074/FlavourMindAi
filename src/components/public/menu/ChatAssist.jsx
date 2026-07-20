"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSession } from '@/lib/auth-client';
import { getChat, saveChat } from '@/lib/chat';
import { getFoods } from '@/lib/food';
import { askFlavourMindAi } from '@/lib/ai';

const ChatAssistant = () => {
    const { data: session, isPending } = useSession();
    const userId = session?.user?.id;

    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! Welcome to FlavourMind. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isHistoryLoading, setIsHistoryLoading] = useState(false);

    const chatEndRef = useRef(null);

    // Auto-scroll to the latest message
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    // Fetch previous chat history when user logs in and opens the chat
    useEffect(() => {
        const fetchHistory = async () => {
            if (!userId) return;
            try {
                setIsHistoryLoading(true);
                const res = await getChat(userId, 0);
                console.log(res.data);
                if (res?.success && res?.data && res.data.length > 0) {
                    const formattedHistory = [];
                    res.data.forEach((item) => {
                        const messageText = item.text || item.content || item.question || item.answer || item.reply;
                        // Normalize roles from DB to frontend standard ('user' or 'assistant')
                        let messageRole = item.role;
                        if (messageRole === 'model' || messageRole === 'bot' || messageRole === 'ai') {
                            messageRole = 'assistant';
                        }

                        if (messageText && messageRole) {
                            formattedHistory.push({ role: messageRole, content: messageText });
                        }
                    });

                    if (formattedHistory.length > 0) {
                        setMessages([
                            { role: 'assistant', content: 'Hello! Welcome back to FlavourMind. How can I help you today?' },
                            ...formattedHistory
                        ]);
                    }
                }
            } catch (error) {
                console.error("Failed to load chat history:", error);
            } finally {
                setIsHistoryLoading(false);
            }
        };

        if (isOpen && userId) {
            fetchHistory();
        }
    }, [isOpen, userId]);

    // Suggested prompts for customers
    const suggestedPrompts = [
        "What's today's special?",
        "How to book a table?",
        "What is the delivery fee?"
    ];

    const handleSendMessage = async (textToSend) => {
        const messageText = textToSend || input;
        if (!messageText.trim()) return;

        // 1. Check if user is logged in
        if (!userId) {
            setMessages((prev) => [
                ...prev,
                { role: 'user', content: messageText },
                { role: 'assistant', content: 'Please log in to chat with our AI assistant and save your chat history.' }
            ]);
            setInput('');
            return;
        }

        const userMessage = { role: 'user', content: messageText };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // 2. Save user message to database
            await saveChat({
                userId,
                text: messageText,
                role: 'user'
            });

            // 3. Fetch foods & previous chat context right before asking AI
            const foodsRes = await getFoods({});
            const menuList = foodsRes?.data || foodsRes || [];

            const chatData = await getChat(userId, 1); // Fetch last few chats for context
            const history = chatData?.data?.flatMap((item) => {
                const text = item.text || item.content || "";
                let role = item.role;
                if (role === 'assistant' || role === 'model' || role === 'bot') {
                    role = 'assistant';
                } else {
                    role = 'user';
                }
                return [{ role, content: text }];
            }) || [];

            // 4. Send everything to AI via server action/function
            const aiResponse = await askFlavourMindAi(userId, messageText, menuList, history);

            if (aiResponse && aiResponse.success && aiResponse.reply) {
                const assistantReply = aiResponse.reply;
                const modelMessage = { role: 'assistant', content: assistantReply };
                setMessages((prev) => [...prev, modelMessage]);

                // 5. Save AI reply to database with 'assistant' role
                await saveChat({
                    userId,
                    text: assistantReply,
                    role: 'assistant'
                });
            } else {
                const fallbackMsg = "Sorry, I couldn't process that right now.";
                setMessages((prev) => [...prev, { role: 'assistant', content: fallbackMsg }]);

                await saveChat({
                    userId,
                    text: fallbackMsg,
                    role: 'assistant'
                });
            }
        } catch (error) {
            console.error("Error handling message:", error);
            setMessages((prev) => [...prev, { role: 'assistant', content: "Sorry, something went wrong. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans">
            {/* 1. Chat Toggle Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-amber-600 hover:bg-amber-700 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 transition-transform hover:scale-105"
                >
                    <span className="text-xl">💬</span>
                    <span className="font-semibold text-sm">Chat with us</span>
                </button>
            )}

            {/* 2. Main Chat Window */}
            {isOpen && (
                <div className="w-80 md:w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">

                    {/* Chat Header */}
                    <div className="bg-amber-600 text-white p-4 flex justify-between items-center shadow-md">
                        <div>
                            <h3 className="font-bold text-base">FlavourMind Bot</h3>
                            <p className="text-xs text-amber-100">Online Customer Support</p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:bg-amber-700 p-1.5 rounded-full transition-colors text-sm w-7 h-7 flex items-center justify-center"
                        >
                            ✕
                        </button>
                    </div>

                    {/* 3. Message Container */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50">
                        {isHistoryLoading ? (
                            <div className="flex justify-center items-center h-full">
                                <p className="text-xs text-gray-500 animate-pulse">Loading previous conversation...</p>
                            </div>
                        ) : (
                            messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                            ? 'bg-amber-600 text-white rounded-br-none'
                                            : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                                            }`}
                                    >
                                        {msg.content}
                                    </div>
                                </div>
                            ))
                        )}

                        {/* 4. Typing Indicator */}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-1.5">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                    <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                </div>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Not Logged In Warning Bar */}
                    {!isPending && !userId && (
                        <div className="bg-amber-50 px-4 py-2 border-t border-amber-200 flex justify-between items-center text-xs text-amber-800">
                            <span>Please log in to chat.</span>
                            <Link href="/login" className="font-bold underline hover:text-amber-900">
                                Login
                            </Link>
                        </div>
                    )}

                    {/* 5. Suggested Prompts Section */}
                    {messages.length <= 2 && !isLoading && userId && (
                        <div className="p-2 bg-white flex flex-wrap gap-1.5 justify-center border-t border-gray-100">
                            {suggestedPrompts.map((prompt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSendMessage(prompt)}
                                    className="text-xs bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-full transition-colors"
                                >
                                    {prompt}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* 6. Input Field & Send Button */}
                    <div className="p-3 bg-white border-t border-gray-200 flex gap-2 items-center">
                        <input
                            type="text"
                            placeholder={userId ? "Type your message here..." : "Please log in first..."}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                            className="flex-1 border border-gray-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none text-sm px-4 py-2.5 rounded-xl transition-all"
                            disabled={isLoading || !userId}
                        />
                        <button
                            onClick={() => handleSendMessage()}
                            className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50"
                            disabled={isLoading || !userId}
                        >
                            Send
                        </button>
                    </div>

                </div>
            )}
        </div>
    );
};

export default ChatAssistant;