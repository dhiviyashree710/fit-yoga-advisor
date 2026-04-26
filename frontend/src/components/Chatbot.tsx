import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import Card from './Card';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hi! I\'m your AI fitness assistant. How can I help you today?', isBot: true },
  ]);
  const [input, setInput] = useState('');

  const suggestions = [
    'Which yoga for back pain?',
    'Best diet for weight loss?',
    'How to reduce stress?',
    'Exercises for beginners?',
  ];

  const getResponse = (question: string): string => {
    const lower = question.toLowerCase();

    if (lower.includes('back pain')) {
      return 'For back pain, I recommend: Bhujangasana (Cobra Pose), Cat-Cow stretch, and Child\'s Pose. Practice 10-15 minutes daily for best results.';
    } else if (lower.includes('weight loss')) {
      return 'For weight loss: Focus on a calorie deficit with balanced meals, include cardio 3-4x/week, stay hydrated, and practice portion control. Aim for 500-700 calorie deficit daily.';
    } else if (lower.includes('stress')) {
      return 'To reduce stress: Try Anulom Vilom (Alternate Nostril Breathing), meditation for 10 minutes daily, Shavasana, and ensure 7-8 hours of sleep.';
    } else if (lower.includes('beginner')) {
      return 'For beginners: Start with 20-30 minute walks, basic yoga like Surya Namaskar, bodyweight exercises (squats, push-ups), and gradually increase intensity.';
    } else {
      return 'I can help with yoga recommendations, exercise plans, nutrition advice, and wellness tips. Try asking about specific conditions or goals!';
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: input,
      isBot: false,
    };

    setMessages([...messages, newMessage]);

    setTimeout(() => {
      const response: Message = {
        id: messages.length + 2,
        text: getResponse(input),
        isBot: true,
      };
      setMessages((prev) => [...prev, response]);
    }, 500);

    setInput('');
  };

  const handleSuggestion = (suggestion: string) => {
    setInput(suggestion);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-br from-green-400 to-blue-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50"
        aria-label="Open chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] z-50">
          <Card className="h-[500px] flex flex-col">
            <div className="bg-gradient-to-br from-green-400 to-blue-500 text-white p-4 rounded-t-2xl">
              <h3 className="font-bold text-lg">AI Fitness Assistant</h3>
              <p className="text-sm opacity-90">Ask me anything about health & fitness</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.isBot
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                        : 'bg-gradient-to-br from-green-400 to-blue-500 text-white'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestion(suggestion)}
                      className="text-xs p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your question..."
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  className="p-2 bg-gradient-to-br from-green-400 to-blue-500 text-white rounded-lg hover:scale-105 transition-transform"
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
