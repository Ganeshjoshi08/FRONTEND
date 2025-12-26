import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Code,
  Megaphone,
  User,
  Headphones,
  Send,
  Settings,
  LogOut,
  LayoutDashboard,
  TrendingUp,
  Calendar,
  Menu,
  X,
} from "lucide-react";

type AgentType =
  | "Team Leader"
  | "Developer Agent"
  | "Marketing Agent"
  | "Customer Agent"
  | "Support Agent";

type Message = {
  id: string;
  text: string;
  sender: "user" | "agent";
  timestamp: Date;
};

const agents: { name: AgentType; icon: typeof Users; color: string }[] = [
  { name: "Team Leader", icon: Users, color: "bg-purple-100 text-purple-600" },
  { name: "Developer Agent", icon: Code, color: "bg-blue-100 text-blue-600" },
  { name: "Marketing Agent", icon: Megaphone, color: "bg-green-100 text-green-600" },
  { name: "Customer Agent", icon: User, color: "bg-yellow-100 text-yellow-600" },
  { name: "Support Agent", icon: Headphones, color: "bg-pink-100 text-pink-600" },
];

const initialMessages: Record<AgentType, Message[]> = {
  "Team Leader": [
    {
      id: "1",
      text: "Hello! I'm your Team Leader AI. How can I help you manage your team today?",
      sender: "agent",
      timestamp: new Date(),
    },
  ],
  "Developer Agent": [
    {
      id: "1",
      text: "Hi! I'm here to help you with development tasks. What are you building?",
      sender: "agent",
      timestamp: new Date(),
    },
  ],
  "Marketing Agent": [
    {
      id: "1",
      text: "Hello! Ready to grow your audience? Let's create an amazing marketing strategy!",
      sender: "agent",
      timestamp: new Date(),
    },
  ],
  "Customer Agent": [
    {
      id: "1",
      text: "Hi there! I can help you understand your customers better. What would you like to know?",
      sender: "agent",
      timestamp: new Date(),
    },
  ],
  "Support Agent": [
    {
      id: "1",
      text: "Hello! I'm your Support AI assistant. How can I help you provide better customer service?",
      sender: "agent",
      timestamp: new Date(),
    },
  ],
};

export function Dashboard() {
  const navigate = useNavigate();
  const [selectedAgent, setSelectedAgent] = useState<AgentType>("Team Leader");
  const [messages, setMessages] = useState<Record<AgentType, Message[]>>(initialMessages);
  const [inputText, setInputText] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };

    const agentResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: `Thanks for your message! As your ${selectedAgent}, I'm processing your request: "${inputText}"`,
      sender: "agent",
      timestamp: new Date(),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedAgent]: [...prev[selectedAgent], userMessage, agentResponse],
    }));

    setInputText("");
  };

  const handleLogout = () => {
    navigate("/login");
  };

  const currentAgent = agents.find((a) => a.name === selectedAgent);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-white p-2 shadow-lg md:hidden"
      >
        {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-40 w-64 transform bg-white shadow-xl transition-transform duration-300 md:relative md:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="border-b p-6">
            <h1 className="tracking-[0.2em] text-sky-400">STARTO</h1>
            <p className="mt-1 text-gray-600">Dashboard</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="mb-6">
              <button className="flex w-full items-center gap-3 rounded-lg bg-gray-100 px-4 py-3 text-gray-900 transition-colors hover:bg-gray-200">
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </button>
            </div>

            <div className="mb-6">
              <h3 className="mb-2 px-4 text-gray-600">Agents</h3>
              <div className="space-y-1">
                {agents.map((agent) => (
                  <button
                    key={agent.name}
                    onClick={() => {
                      setSelectedAgent(agent.name);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                      selectedAgent === agent.name
                        ? "bg-blue-100 text-blue-600"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <agent.icon className="h-5 w-5" />
                    {agent.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100">
                <TrendingUp className="h-5 w-5" />
                Performance
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100">
                <Calendar className="h-5 w-5" />
                Timeline Box
              </button>
            </div>
          </nav>

          {/* Bottom Actions */}
          <div className="border-t p-4">
            <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100">
              <Settings className="h-5 w-5" />
              Settings
            </button>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex flex-1 flex-col">
        {/* Chat Header */}
        <header className="flex items-center gap-4 border-b bg-white px-6 py-4 shadow-sm">
          <div className={`rounded-full p-3 ${currentAgent?.color}`}>
            {currentAgent && <currentAgent.icon className="h-6 w-6" />}
          </div>
          <div>
            <h2>Chat with {selectedAgent}</h2>
            <p className="text-gray-600">AI Assistant</p>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-3xl space-y-4">
            {messages[selectedAgent].map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-900"
                  }`}
                >
                  <p>{message.text}</p>
                  <p
                    className={`mt-1 text-xs ${
                      message.sender === "user" ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t bg-white p-6">
          <form onSubmit={handleSendMessage} className="mx-auto flex max-w-3xl gap-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 rounded-full border border-gray-300 px-6 py-3 focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
