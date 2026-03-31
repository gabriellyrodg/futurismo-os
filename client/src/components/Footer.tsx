import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-background/50 backdrop-blur-sm border-t border-neon-cyan/20 mt-16 py-8">
      <div className="container">
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="space-y-2">
            <p className="text-sm md:text-base text-neon-cyan font-mono">
              FUTURISMO OS
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              Plataforma Educacional Interativa sobre o Movimento Vanguardista Futurista Italiano
            </p>
          </div>

          <div className="border-t border-neon-cyan/20 pt-4 mt-4">
            <p className="text-xs md:text-sm text-muted-foreground mb-3">
              Projeto desenvolvido pelos alunos da Wallace Castello Dutra - 3M02ADM
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-xs md:text-sm text-neon-pink">
              <span>Gabrielly</span>
              <span>•</span>
              <span>Carlos Filipe</span>
              <span>•</span>
              <span>Maria Luiza</span>
              <span>•</span>
              <span>Maria Eduarda</span>
              <span>•</span>
              <span>Juliano</span>
              <span>•</span>
              <span>Gustavo</span>
            </div>
          </div>

          <div className="border-t border-neon-cyan/20 pt-4 mt-4">
            <p className="text-xs text-muted-foreground">
              © 2026 Futurismo OS. Todos os direitos reservados.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
