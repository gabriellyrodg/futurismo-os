import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { getLoginUrl } from '@/const';

export default function Navigation() {
  const { isAuthenticated, user, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'HOME', icon: '⚡' },
    { href: '/education', label: 'EDUCATION', icon: '📚' },
    { href: '/quiz', label: 'QUIZ', icon: '🧠' },
    { href: '/game', label: 'GAME', icon: '🎮' },
    { href: '/ranking', label: 'RANKING', icon: '🏆' },
    { href: '/chatbot', label: 'CHAT', icon: '💬' },
  ];

  const isActive = (href: string) => location === href;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-neon-cyan/20 scanlines">
      <div className="container py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 group cursor-pointer">
              <div className="text-2xl md:text-3xl font-bold text-neon-pink neon-glow-pink animate-pulse-glow">
                ⚡ FUTURISMO OS
              </div>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={`px-3 py-2 rounded text-sm font-mono uppercase tracking-wider transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-neon-cyan neon-glow-cyan bg-neon-cyan/10 border border-neon-cyan/50'
                      : 'text-muted-foreground hover:text-neon-cyan hover:border-b-2 hover:border-neon-cyan'
                  }`}
                >
                  {item.icon} {item.label}
                </a>
              </Link>
            ))}
          </div>

          {/* Auth Section */}
          <div className="flex items-center gap-2 md:gap-4">
            {isAuthenticated && user ? (
              <>
                <Link href="/profile">
                  <a className="hidden sm:flex items-center gap-2 px-3 py-2 rounded text-sm font-mono text-neon-cyan hover:text-neon-pink transition-colors">
                    👤 {user.name?.split(' ')[0] || 'Player'}
                  </a>
                </Link>
                <Button
                  onClick={() => logout()}
                  size="sm"
                  className="text-xs md:text-sm bg-black text-white border border-black hover:bg-red-600 hover:border-red-600 transition-all duration-200"
                >
                  LOGOUT
                </Button>
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                size="sm"
                className="text-xs md:text-sm bg-gradient-to-r from-neon-pink to-neon-cyan text-background hover:shadow-lg hover:shadow-neon-pink/50"
              >
                LOGIN
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-neon-cyan hover:text-neon-pink transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden mt-4 pt-4 border-t border-neon-cyan/20 space-y-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={`block px-3 py-2 rounded text-sm font-mono uppercase tracking-wider transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-neon-cyan neon-glow-cyan bg-neon-cyan/10 border border-neon-cyan/50'
                      : 'text-muted-foreground hover:text-neon-cyan'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.icon} {item.label}
                </a>
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  );
}
