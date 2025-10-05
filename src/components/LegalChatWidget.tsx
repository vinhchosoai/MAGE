import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2,
  Scale,
  Bot,
  User
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "consultant";
  timestamp: Date;
}

const quickQuestions = [
  "What is the Outer Space Treaty?",
  "How do I license a satellite?",
  "Space debris liability rules?",
  "Commercial space mining laws?"
];

const consultantResponses: { [key: string]: string } = {
  "hello": "Hello! I'm your Space Law Consultant. I can help you with questions about international space treaties, national regulations, licensing, liability, and more. What would you like to know?",
  "outer space treaty": "The Outer Space Treaty (1967) is the foundation of international space law. Key principles include: (1) Space exploration is free for all nations, (2) No nation can claim sovereignty over outer space or celestial bodies, (3) Space activities must benefit all countries, (4) Weapons of mass destruction are prohibited in space. How can I help you further with this topic?",
  "satellite": "Satellite licensing varies by country. In the US, the FCC regulates commercial satellites. You'll need: (1) Frequency coordination through ITU, (2) Launch license from FAA, (3) Payload approval, (4) Liability insurance. The process typically takes 6-12 months. Which aspect would you like more details on?",
  "debris": "Space debris liability is governed by the Liability Convention (1972). The 'launching state' bears absolute liability for damage caused by their space objects on Earth's surface. For collisions in space, fault-based liability applies. Recent regulations now require satellites to deorbit within 5 years post-mission. Need specifics on any aspect?",
  "mining": "Space resource mining laws are evolving. The US SPACE Act (2015) and Luxembourg law (2017) allow private ownership of extracted resources, though this is debated under the non-appropriation principle of the Outer Space Treaty. The Artemis Accords (2020) establish 'safety zones' around extraction sites. What specific aspect interests you?",
  "license": "Space activity licensing requirements depend on your jurisdiction and activity type. Common requirements include: (1) Technical capability demonstration, (2) Financial responsibility (insurance), (3) Environmental compliance, (4) National security clearance, (5) International treaty obligations. Which country are you operating from?",
  "liability": "Space liability follows the Liability Convention (1972): Launching states have absolute liability for surface damage, and fault-based liability for space-to-space incidents. Commercial operators need insurance covering third-party liability. Minimum coverage varies by country (US requires up to $500M). Would you like details on a specific scenario?",
  "artemis": "The Artemis Accords are bilateral agreements based on the Outer Space Treaty for lunar exploration cooperation. Key principles: peaceful purposes, transparency, interoperability, emergency assistance, space object registration, scientific data release, protecting heritage sites, space resource utilization, deconfliction of activities, and orbital debris mitigation. 35+ countries have signed. Questions about specific provisions?",
  "commercial": "Commercial space law covers launch services, satellite operations, space tourism, and resource extraction. Key considerations: (1) Regulatory compliance (FAA, FCC in US), (2) Export controls (ITAR), (3) Liability and insurance, (4) Intellectual property, (5) Contracts and partnerships. What type of commercial activity are you pursuing?",
  "default": "That's an interesting question about space law! While I can provide general information on international treaties, national regulations, licensing, liability, and commercial space activities, I recommend consulting with a licensed space law attorney for specific legal advice. Could you rephrase your question or ask about a specific area like satellites, debris, licensing, or international treaties?"
};

function getConsultantResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
    return consultantResponses["hello"];
  }
  if (lowerMessage.includes("outer space treaty") || lowerMessage.includes("ost")) {
    return consultantResponses["outer space treaty"];
  }
  if (lowerMessage.includes("satellite") || lowerMessage.includes("orbital")) {
    return consultantResponses["satellite"];
  }
  if (lowerMessage.includes("debris") || lowerMessage.includes("collision")) {
    return consultantResponses["debris"];
  }
  if (lowerMessage.includes("mining") || lowerMessage.includes("resource") || lowerMessage.includes("asteroid")) {
    return consultantResponses["mining"];
  }
  if (lowerMessage.includes("license") || lowerMessage.includes("licensing") || lowerMessage.includes("permit")) {
    return consultantResponses["license"];
  }
  if (lowerMessage.includes("liability") || lowerMessage.includes("insurance")) {
    return consultantResponses["liability"];
  }
  if (lowerMessage.includes("artemis")) {
    return consultantResponses["artemis"];
  }
  if (lowerMessage.includes("commercial") || lowerMessage.includes("business") || lowerMessage.includes("company")) {
    return consultantResponses["commercial"];
  }
  
  return consultantResponses["default"];
}

export function LegalChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your Space Law Consultant. I can assist you with questions about space treaties, regulations, licensing, and legal compliance. How may I help you today?",
      sender: "consultant",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate consultant typing and response
    setTimeout(() => {
      const consultantMessage: Message = {
        id: messages.length + 2,
        text: getConsultantResponse(inputValue),
        sender: "consultant",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, consultantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        size="lg"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all z-50 bg-blue-600 hover:bg-blue-700"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <div 
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        isMinimized ? 'w-80' : 'w-96'
      }`}
      style={{ maxHeight: isMinimized ? '60px' : '600px' }}
    >
      <Card className="shadow-2xl border-2 flex flex-col h-full">
        {/* Header */}
        <CardHeader className="pb-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="h-10 w-10 border-2 border-white">
                  <AvatarImage src="https://images.unsplash.com/photo-1607988795674-7aabddad6ec0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbnRpc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk2MzI3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
                  <AvatarFallback>LC</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <CardTitle className="text-white text-base">Legal Consultant</CardTitle>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-blue-100">Online</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-white hover:bg-blue-700"
                onClick={() => setIsMinimized(!isMinimized)}
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-white hover:bg-blue-700"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Chat Content */}
        {!isMinimized && (
          <>
            <CardContent className="flex-1 p-4 overflow-hidden flex flex-col" style={{ maxHeight: '400px' }}>
              {/* Quick Questions */}
              {messages.length === 1 && (
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.map((question, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors"
                        onClick={() => handleQuickQuestion(question)}
                      >
                        {question}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages */}
              <ScrollArea className="flex-1 pr-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-2 ${
                        message.sender === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {message.sender === "consultant" && (
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarFallback className="bg-blue-100 text-blue-700">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={`max-w-[75%] rounded-lg px-3 py-2 ${
                          message.sender === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === "user"
                              ? "text-blue-100"
                              : "text-gray-500"
                          }`}
                        >
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                      {message.sender === "user" && (
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarFallback className="bg-gray-200 text-gray-700">
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex gap-2 justify-start">
                      <Avatar className="h-8 w-8 flex-shrink-0">
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-gray-100 rounded-lg px-4 py-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </CardContent>

            {/* Input Area */}
            <div className="p-4 border-t bg-gray-50">
              <div className="flex items-center gap-2 mb-2">
                <Scale className="h-4 w-4 text-blue-600" />
                <p className="text-xs text-muted-foreground">
                  For general information only. Consult a licensed attorney for legal advice.
                </p>
              </div>
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask about space law..."
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  size="icon"
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={!inputValue.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
