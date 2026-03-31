import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import { motion } from 'framer-motion';

export function HUD() {
  const { data: user } = trpc.user.getProfile.useQuery();
  const [displayScore, setDisplayScore] = useState(0);
  const [displayEnergy, setDisplayEnergy] = useState(100);

  useEffect(() => {
    if (user) {
      setDisplayScore(user.score);
      setDisplayEnergy(user.energy);
    }
  }, [user]);

  const energyPercentage = (displayEnergy / (user?.maxEnergy || 100)) * 100;

  return (
    <div className="fixed top-20 left-0 right-0 z-30 bg-gradient-to-b from-background/90 to-transparent backdrop-blur-sm border-b border-neon-cyan/20 scanlines">
      <div className="container py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Score Display */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="text-xs text-neon-cyan uppercase tracking-widest font-mono">SCORE</span>
            <span className="text-lg md:text-xl font-bold text-neon-pink neon-glow-pink">
              {displayScore.toLocaleString()}
            </span>
          </motion.div>

          {/* Energy Display */}
          <motion.div
            className="flex items-center gap-2 flex-1 max-w-xs"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-xs text-neon-cyan uppercase tracking-widest font-mono">ENERGY</span>
            <div className="flex-1 bg-background/50 rounded h-2 border border-neon-cyan/30 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-neon-cyan to-neon-pink"
                initial={{ width: 0 }}
                animate={{ width: `${energyPercentage}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{
                  boxShadow: '0 0 10px rgba(0, 217, 255, 0.8)',
                }}
              />
            </div>
            <span className="text-xs text-neon-cyan font-mono whitespace-nowrap">
              {displayEnergy}/{user?.maxEnergy || 100}
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
