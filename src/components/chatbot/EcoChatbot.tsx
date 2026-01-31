import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Leaf, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useLocation } from "react-router-dom";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const pageContexts: Record<string, string> = {
  "/": "general sustainability and eco-living",
  "/air-quality": "air quality, AQI levels, pollution, and respiratory health",
  "/energy-water": "energy conservation, water saving, and utility efficiency",
  "/waste": "waste segregation, recycling, and proper disposal",
};

const quickResponses: Record<string, string[]> = {
  "/": [
    "Hi! I'm your Eco AI assistant. I can help you with:\n\n🌬️ **Air Quality** - Check AQI levels and health tips\n💡 **Energy Saving** - Reduce your electricity bills\n💧 **Water Conservation** - Save water at home\n♻️ **Waste Segregation** - Sort waste correctly\n\nWhat would you like to learn about?",
    "Great question! Here are some quick eco-tips:\n\n1. Turn off lights when leaving a room\n2. Use reusable bags for shopping\n3. Fix leaky taps immediately\n4. Separate wet and dry waste\n5. Check air quality before outdoor activities",
  ],
  "/air-quality": [
    "I can help you understand air quality! The AQI (Air Quality Index) ranges from 0-500:\n\n🟢 **0-50**: Good - Safe for everyone\n🟡 **51-100**: Moderate - Acceptable\n🟠 **101-150**: Unhealthy for sensitive groups\n🔴 **151-200**: Unhealthy for all\n🟣 **201-300**: Very Unhealthy\n🟤 **301+**: Hazardous\n\nWhat would you like to know about air quality?",
  ],
  "/energy-water": [
    "I'm here to help you save energy and water! Here are some quick tips:\n\n💡 **Energy**:\n- Switch to LED bulbs (75% less energy)\n- Unplug devices when not in use\n- Use natural light during the day\n\n💧 **Water**:\n- Fix leaky taps (saves 20L/day)\n- Take shorter showers\n- Use a bucket instead of hose\n\nAsk me for more specific tips!",
  ],
  "/waste": [
    "Let me help you sort your waste correctly!\n\n🟢 **Wet Waste** (Green bin):\n- Food scraps, vegetable peels, tea bags\n\n🔵 **Dry Waste** (Blue bin):\n- Paper, plastic, metal, glass\n\n🟡 **E-Waste**:\n- Batteries, electronics, cables\n\n🔴 **Hazardous**:\n- Chemicals, medicines, paints\n\nTell me an item and I'll tell you where it goes!",
  ],
};

export function EcoChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Add welcome message when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const context = pageContexts[location.pathname] || pageContexts["/"];
      const responses = quickResponses[location.pathname] || quickResponses["/"];
      setMessages([
        {
          role: "assistant",
          content: responses[0],
        },
      ]);
    }
  }, [isOpen, location.pathname, messages.length]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    // Simulate AI response (in production, this would call an AI API)
    setTimeout(() => {
      const context = pageContexts[location.pathname] || "general sustainability";
      const responses = getContextualResponse(userMessage, context);
      setMessages((prev) => [...prev, { role: "assistant", content: responses }]);
      setIsLoading(false);
    }, 1000);
  };

  const getContextualResponse = (query: string, context: string): string => {
    const lowerQuery = query.toLowerCase();

    // Waste sorting queries
    if (lowerQuery.includes("plastic bottle") || lowerQuery.includes("bottle")) {
      return "♻️ **Plastic bottles** go in the **Dry Waste (Blue bin)**!\n\nTip: Remove the cap and rinse before disposing. Caps can be collected separately for recycling programs.";
    }
    if (lowerQuery.includes("banana") || lowerQuery.includes("fruit") || lowerQuery.includes("vegetable")) {
      return "🟢 **Fruit and vegetable peels** go in the **Wet Waste (Green bin)**!\n\nTip: These are great for composting. Consider starting a home compost bin!";
    }
    if (lowerQuery.includes("battery") || lowerQuery.includes("batteries")) {
      return "⚠️ **Batteries** are **E-Waste** and should NOT go in regular bins!\n\nDrop them at designated e-waste collection centers or electronics stores that accept them.";
    }
    if (lowerQuery.includes("medicine") || lowerQuery.includes("pills")) {
      return "🔴 **Medicines** are **Hazardous Waste**!\n\nNever flush or throw in regular bins. Return expired medicines to pharmacies or designated collection points.";
    }

    // Energy queries
    if (lowerQuery.includes("save electricity") || lowerQuery.includes("reduce power")) {
      return "💡 Here are top ways to save electricity:\n\n1. Switch to LED bulbs (saves 75% energy)\n2. Use appliances during off-peak hours\n3. Set AC to 24°C instead of lower\n4. Unplug chargers when not in use\n5. Use natural light during daytime\n\nThese can reduce your bill by 20-30%!";
    }

    // Water queries
    if (lowerQuery.includes("save water") || lowerQuery.includes("water saving")) {
      return "💧 Smart water-saving tips:\n\n1. Fix leaky taps (saves 20L/day)\n2. Take 5-minute showers\n3. Use bucket instead of running tap\n4. Collect AC water for plants\n5. Run washing machine with full loads\n\nA family can save 100L/day with these!";
    }

    // AQI queries
    if (lowerQuery.includes("aqi") || lowerQuery.includes("air quality")) {
      return "🌬️ About Air Quality Index (AQI):\n\nAQI measures pollution levels in the air:\n- 0-50: Good ✅\n- 51-100: Moderate 🟡\n- 101-150: Unhealthy for sensitive groups 🟠\n- 151+: Unhealthy for all ⚠️\n\nCheck your local AQI before outdoor activities!";
    }

    // Default contextual response
    return `I'm happy to help with ${context}! 🌱\n\nYou can ask me about:\n- Specific items and where to dispose them\n- Tips for saving energy or water\n- Understanding air quality levels\n- General eco-friendly practices\n\nWhat would you like to know?`;
  };

  return (
    <div className="chatbot-container">
      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary to-accent text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Eco AI Assistant</h3>
                <p className="text-xs opacity-80">Ask me anything about sustainability</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[300px]">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-secondary text-secondary-foreground rounded-bl-md"
                  )}
                >
                  <div className="whitespace-pre-wrap">{message.content}</div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                  <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about sustainability..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "chatbot-bubble",
          isOpen && "rotate-180"
        )}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}
