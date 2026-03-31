import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';

export default function Login() {
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [, setLocation] = useLocation();
  
  const utils = trpc.useUtils();
  
  const loginMutation = trpc.auth.simpleLogin.useMutation({
    onSuccess: () => {
      utils.auth.me.invalidate();
      setTimeout(() => setLocation('/'), 100);
    },
    onError: (err: any) => {
      setError(err.message || 'Erro ao fazer login');
    },
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email.trim() || !nickname.trim()) {
      setError('Por favor, preencha email e nickname');
      return;
    }

    loginMutation.mutate({ email: email.trim(), name: nickname.trim() });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center pb-24 md:pb-0">
      <div className="container max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="neon-border-cyan p-8 bg-card/50 backdrop-blur-sm">
            <h1 className="text-4xl font-bold text-neon-cyan neon-glow-cyan mb-2 text-center">
              ⚡ FUTURISMO
            </h1>
            <p className="text-neon-pink text-center mb-8 font-bold">OS</p>
            
            <h2 className="text-2xl font-bold text-neon-pink neon-glow-pink mb-6 text-center">
              ENTRAR
            </h2>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-neon-cyan mb-2 text-sm font-mono">
                  EMAIL
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full bg-background/50 border border-neon-cyan/30 rounded px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-cyan"
                />
              </div>

              <div>
                <label className="block text-neon-cyan mb-2 text-sm font-mono">
                  NICKNAME
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="seu nickname"
                  className="w-full bg-background/50 border border-neon-cyan/30 rounded px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-cyan"
                />
              </div>

              {error && (
                <div className="bg-red-600/20 border border-red-600/50 rounded px-4 py-2 text-red-600 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loginMutation.isPending}
                className="w-full px-4 py-2 bg-black text-white border border-red-600 rounded hover:bg-red-600 transition-colors font-mono font-bold disabled:opacity-50"
              >
                {loginMutation.isPending ? 'ENTRANDO...' : 'ENTRAR'}
              </button>
            </form>

            <p className="text-center text-muted-foreground text-sm mt-6">
              Crie uma conta preenchendo email e nickname acima
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
