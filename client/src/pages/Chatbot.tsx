import { useState, useRef, useEffect } from 'react';
import { trpc } from '@/lib/trpc';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';

export default function Chatbot() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatMutation = trpc.chatbot.chat.useMutation();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages([...messages, userMessage]);
    setInput('');

    try {
      const res = await chatMutation.mutateAsync({ message: input });
      setMessages(prev => [...prev, { role: 'assistant', content: res.response }]);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <div className="container py-8 md:py-12 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan mb-4">
            💬 CHATBOT FUTURISTA
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Faça perguntas sobre o movimento futurista italiano
          </p>

          <Card className="neon-border-cyan p-6 md:p-8 bg-card/50 backdrop-blur-sm h-96 md:h-[500px] flex flex-col">
            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50'
                        : 'bg-neon-pink/20 text-neon-pink border border-neon-pink/50'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Digite sua pergunta..."
                className="flex-1 bg-background/50 border border-neon-cyan/30 rounded px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-cyan"
              />
              <Button
                onClick={handleSendMessage}
                disabled={chatMutation.isPending}
                className="btn-blue"
              >
                <Send size={18} />
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
