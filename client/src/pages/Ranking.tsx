import { trpc } from '@/lib/trpc';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/_core/hooks/useAuth';

export default function Ranking() {
  const { data: topPlayers, isLoading } = trpc.ranking.getTopPlayers.useQuery({ limit: 10 });
  const { isAuthenticated, user } = useAuth();

  if (isLoading) return <div className="container py-8">Carregando ranking...</div>;

  // Find user's position in ranking
  const userPosition = topPlayers?.findIndex((p) => p.id === user?.id) ?? -1;

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <div className="container py-8 md:py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan mb-4">
            🏆 RANKING GLOBAL
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Top 10 jogadores com as maiores pontuações
          </p>

          {isAuthenticated && userPosition >= 0 && (
            <Card className="neon-border-pink p-4 md:p-6 bg-card/50 backdrop-blur-sm mb-8">
              <p className="text-neon-pink font-bold">
                Sua Posição: #{userPosition + 1} | Pontuação: {topPlayers?.[userPosition]?.score} | Nível: {topPlayers?.[userPosition]?.level}
              </p>
            </Card>
          )}

          <div className="space-y-3">
            {topPlayers?.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`p-4 md:p-6 ${index === 0 ? 'neon-border-pink' : 'neon-border-cyan'} bg-card/50 backdrop-blur-sm`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-neon-cyan">#{index + 1}</div>
                      <div>
                        <p className="font-bold text-neon-pink">{player.name}</p>
                        <p className="text-sm text-muted-foreground">Nível {player.level}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-neon-cyan">{player.score}</p>
                      <p className="text-xs text-muted-foreground">pontos</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
