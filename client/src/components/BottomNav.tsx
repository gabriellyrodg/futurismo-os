import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { BookOpen, Brain, Gamepad2, Trophy, MessageSquare, User } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';

export default function BottomNav() {
  const [location, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  const navItems = [
    { href: '/education', icon: BookOpen, label: 'Educação', active: location === '/education' },
    { href: '/quiz', icon: Brain, label: 'Quiz', active: location === '/quiz' },
    { href: '/game', icon: Gamepad2, label: 'Game', active: location === '/game' },
    { href: '/ranking', icon: Trophy, label: 'Ranking', active: location === '/ranking' },
    { href: '/chatbot', icon: MessageSquare, label: 'Chat', active: location === '/chatbot' },
    { href: '/profile', icon: User, label: 'Perfil', active: location === '/profile' },
  ];

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-t border-neon-cyan/30 md:hidden"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-around items-center h-20 px-1 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.href}
              onClick={() => setLocation(item.href)}
              className={`flex flex-col items-center justify-center gap-1 px-2 py-3 rounded-lg transition-all flex-1 ${
                item.active
                  ? 'text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/50'
                  : 'text-muted-foreground hover:text-neon-cyan'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={24} />
              <span className="text-xs font-mono leading-tight">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
