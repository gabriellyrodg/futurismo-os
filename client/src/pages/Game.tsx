import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface Obstacle {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function Game() {
  const { user } = useAuth();
  const submitScore = trpc.game.submitScore.useMutation();
  const utils = trpc.useUtils();
  
  const [gameActive, setGameActive] = useState(false);
  const [score, setScore] = useState(0);
  const [playerX, setPlayerX] = useState(50);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [gameTime, setGameTime] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  
  const playerXRef = useRef(50);
  const gameStartTimeRef = useRef<number | null>(null);
  const obstacleCounterRef = useRef(0);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  // Responsive game dimensions
  const GAME_WIDTH = typeof window !== 'undefined' ? Math.min(400, window.innerWidth - 40) : 400;
  const GAME_HEIGHT = 300;
  const PLAYER_SIZE = 30;
  const OBSTACLE_SIZE = 40;
  const GAME_DURATION = 30;

  const startGame = () => {
    setGameActive(true);
    setScore(0);
    setGameTime(0);
    setGameOver(false);
    setPlayerX(50);
    playerXRef.current = 50;
    setObstacles([]);
    gameStartTimeRef.current = Date.now();
    obstacleCounterRef.current = 0;
  };

  const endGame = async (finalScore: number, duration: number) => {
    setGameActive(false);
    setGameOver(true);

    if (user && finalScore > 0) {
      try {
        await submitScore.mutateAsync({ score: finalScore, duration });
        await utils.user.getProfile.invalidate();
        await utils.ranking.getTopPlayers.invalidate();
        toast.success(`✓ +${finalScore} pontos ganhos!`);
      } catch (error) {
        console.error('Error submitting score:', error);
        toast.error('Erro ao salvar pontos');
      }
    }
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameActive) return;

      if (e.key === 'ArrowLeft') {
        const newX = Math.max(0, playerXRef.current - 15);
        playerXRef.current = newX;
        setPlayerX(newX);
      } else if (e.key === 'ArrowRight') {
        const newX = Math.min(GAME_WIDTH - PLAYER_SIZE, playerXRef.current + 15);
        playerXRef.current = newX;
        setPlayerX(newX);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameActive, GAME_WIDTH]);

  // Mouse/Touch controls
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!gameActive || !gameContainerRef.current) return;
    
    const rect = gameContainerRef.current.getBoundingClientRect();
    let clientX: number;

    if ('touches' in e) {
      clientX = e.touches[0]?.clientX ?? 0;
    } else {
      clientX = e.clientX;
    }

    const x = ((clientX - rect.left) / rect.width) * GAME_WIDTH;
    const newX = Math.max(0, Math.min(GAME_WIDTH - PLAYER_SIZE, x));
    playerXRef.current = newX;
    setPlayerX(newX);
  };

  // Main game loop
  useEffect(() => {
    if (!gameActive || !gameStartTimeRef.current) return;

    const gameLoop = setInterval(() => {
      const elapsed = (Date.now() - gameStartTimeRef.current!) / 1000;
      setGameTime(Math.floor(elapsed));

      // Check if game time exceeded
      if (elapsed >= GAME_DURATION) {
        setGameActive(false);
        setGameOver(true);
        endGame(score, GAME_DURATION);
        return;
      }

      obstacleCounterRef.current += 1;

      // Create new obstacles
      if (obstacleCounterRef.current > 25) {
        const newObstacle: Obstacle = {
          id: Date.now(),
          x: Math.random() * (GAME_WIDTH - OBSTACLE_SIZE),
          y: -OBSTACLE_SIZE,
          width: OBSTACLE_SIZE,
          height: OBSTACLE_SIZE,
        };
        setObstacles(prev => [...prev, newObstacle]);
        obstacleCounterRef.current = 0;
      }

      // Move obstacles and check collisions
      setObstacles(prev => {
        const updated: Obstacle[] = [];
        let pointsEarned = 0;

        prev.forEach(obs => {
          const newObs = { ...obs, y: obs.y + 4 };

          // Check if obstacle passed bottom without collision (dodged)
          if (newObs.y > GAME_HEIGHT) {
            pointsEarned += 10;
            return;
          }

          // Check collision with player
          if (
            playerXRef.current < newObs.x + newObs.width &&
            playerXRef.current + PLAYER_SIZE > newObs.x &&
            GAME_HEIGHT - PLAYER_SIZE < newObs.y + newObs.height &&
            GAME_HEIGHT - PLAYER_SIZE + PLAYER_SIZE > newObs.y
          ) {
            // Collision detected - end game
            setGameActive(false);
            setGameOver(true);
            endGame(score, Math.floor(elapsed));
            return;
          }

          updated.push(newObs);
        });

        if (pointsEarned > 0) {
          setScore(s => s + pointsEarned);
        }

        return updated;
      });
    }, 40);

    return () => clearInterval(gameLoop);
  }, [gameActive, score, user]);

  return (
    <div className="min-h-screen bg-background pb-8 md:pb-0">
      <div className="container py-4 md:py-12">
        <motion.div
          className="mb-6 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan mb-2 md:mb-4">
            🎮 DODGE THE CRITICS
          </h1>
          <p className="text-sm md:text-lg text-muted-foreground">
            Desvie dos críticos! Use setas, mouse ou toque para controlar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-8">
          {/* Game Area */}
          <div className="md:col-span-2">
            <Card className="neon-border-cyan p-2 md:p-4 bg-card/50 backdrop-blur-sm">
              <div
                ref={gameContainerRef}
                className="relative bg-black/50 border-2 border-neon-cyan/50 rounded overflow-hidden mx-auto"
                style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
                onMouseMove={handleMouseMove}
                onTouchMove={handleMouseMove}
              >
                {/* Player (Circle at bottom) */}
                <motion.div
                  className="absolute bg-gradient-to-r from-neon-pink to-neon-cyan rounded-full"
                  style={{
                    width: PLAYER_SIZE,
                    height: PLAYER_SIZE,
                    left: playerX,
                    top: GAME_HEIGHT - PLAYER_SIZE,
                    boxShadow: '0 0 20px rgba(255, 0, 110, 0.8)',
                  }}
                  animate={{ scale: gameActive ? 1 : 0.8 }}
                />

                {/* Obstacles (Critics falling) */}
                {obstacles.map(obs => (
                  <motion.div
                    key={obs.id}
                    className="absolute bg-neon-cyan/80 rounded-lg flex items-center justify-center text-lg font-bold text-background"
                    style={{
                      width: obs.width,
                      height: obs.height,
                      left: obs.x,
                      top: obs.y,
                      boxShadow: '0 0 15px rgba(0, 217, 255, 0.6)',
                    }}
                  >
                    ⚠️
                  </motion.div>
                ))}

                {/* Game Over Overlay */}
                {gameOver && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="text-center">
                      <p className="text-xl md:text-2xl font-bold text-neon-pink neon-glow-pink mb-2 md:mb-4">
                        JOGO TERMINADO!
                      </p>
                      <p className="text-2xl md:text-4xl font-bold text-neon-cyan neon-glow-cyan mb-3 md:mb-6">
                        {score} pontos
                      </p>
                      <p className="text-base md:text-lg text-muted-foreground">
                        Tempo: {gameTime}s
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </Card>
          </div>

          {/* Stats Panel */}
          <div className="space-y-3 md:space-y-4">
            <Card className="neon-border-cyan p-4 md:p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-base md:text-lg font-bold text-neon-pink neon-glow-pink mb-4">ESTATÍSTICAS</h3>
              
              <div className="space-y-3">
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Tempo</p>
                  <p className="text-2xl md:text-3xl font-bold text-neon-cyan">{gameTime}s / {GAME_DURATION}s</p>
                </div>

                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Pontos</p>
                  <p className="text-2xl md:text-3xl font-bold text-neon-pink">{score}</p>
                </div>

                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Críticos</p>
                  <p className="text-2xl md:text-3xl font-bold text-neon-cyan">{obstacles.length}</p>
                </div>
              </div>
            </Card>

            {/* Controls */}
            <Card className="neon-border-cyan p-4 md:p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-base md:text-lg font-bold text-neon-pink neon-glow-pink mb-3">CONTROLES</h3>
              
              <div className="space-y-2 text-xs md:text-sm text-muted-foreground mb-4">
                <p>⬅️ ➡️ Setas ou Mouse</p>
                <p>👆 Toque para mobile</p>
                <p>⏱️ {GAME_DURATION}s duração</p>
              </div>

              {gameActive ? (
                <Button
                  onClick={() => endGame(score, gameTime)}
                  className="w-full btn-blue text-sm md:text-base"
                >
                  PARAR
                </Button>
              ) : (
                <Button
                  onClick={startGame}
                  disabled={submitScore.isPending}
                  className="w-full btn-blue text-sm md:text-base disabled:opacity-50"
                >
                  {submitScore.isPending ? 'SALVANDO...' : gameOver ? 'JOGAR NOVAMENTE' : 'INICIAR'}
                </Button>
              )}
            </Card>

            {/* Instructions */}
            <Card className="neon-border-cyan p-4 md:p-6 bg-card/50 backdrop-blur-sm hidden md:block">
              <h3 className="text-base md:text-lg font-bold text-neon-cyan neon-glow-cyan mb-2">OBJETIVO</h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Desvie dos críticos! +10 pts por crítico evitado. Colisão = fim do jogo.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
