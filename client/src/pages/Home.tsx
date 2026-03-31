import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/_core/hooks/useAuth";
import { ArrowRight, Zap, BookOpen, Brain, Gamepad2, Trophy, MessageSquare } from "lucide-react";

export default function Home() {
  const { isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: "📚",
      title: "Módulo Educacional",
      description: "Aprenda sobre o movimento futurista italiano com conteúdo interativo",
      href: "/education",
    },
    {
      icon: "🧠",
      title: "Quiz Interativo",
      description: "Teste seus conhecimentos sobre futurismo com perguntas dinâmicas",
      href: "/quiz",
    },
    {
      icon: "🎮",
      title: "Game Futurista",
      description: "Jogue e ganhe pontos enquanto aprende sobre arte vanguardista",
      href: "/game",
    },
    {
      icon: "🏆",
      title: "Ranking Global",
      description: "Compita com outros jogadores e suba no ranking mundial",
      href: "/ranking",
    },
    {
      icon: "💬",
      title: "Chatbot Temático",
      description: "Converse com um assistente especializado em futurismo",
      href: "/chatbot",
    },
    {
      icon: "🎓",
      title: "Certificados",
      description: "Obtenha certificados únicos ao completar todos os módulos",
      href: "/profile",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 container">
        <motion.div
          className="text-center space-y-6 md:space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="text-neon-pink neon-glow-pink">
                FUTURISMO
              </span>
              <br />
              <span className="text-neon-cyan neon-glow-cyan">
                OS
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Plataforma educacional interativa sobre o movimento vanguardista futurista italiano
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <>
                <Link href="/education">
                  <Button className="w-full sm:w-auto bg-black text-white border border-black hover:bg-red-600 hover:border-red-600 text-lg px-8 py-6 transition-all duration-200">
                    COMEÇAR <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Button
                  onClick={() => logout()}
                  className="w-full sm:w-auto bg-black text-white border border-black hover:bg-red-600 hover:border-red-600 text-lg px-8 py-6 transition-all duration-200"
                >
                  LOGOUT
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => setLocation('/login')}
                  className="w-full sm:w-auto bg-black text-white border border-black hover:bg-red-600 hover:border-red-600 text-lg px-8 py-6 transition-all duration-200"
                >
                  ENTRAR <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button
                  className="w-full sm:w-auto bg-black text-white border border-black text-lg px-8 py-6"
                  disabled
                >
                  EXPLORAR
                </Button>
              </>
            )}
          </div>
        </motion.div>

        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl -z-10 animate-pulse" />
      </section>

      {/* Features Section */}
      {isAuthenticated && (
        <section className="py-16 md:py-24 container">
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan mb-4">
              EXPLORE O FUTURISMO
            </h2>
            <p className="text-lg text-muted-foreground">
              Descubra as funcionalidades da plataforma educacional
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Link href={feature.href} className="block h-full">
                  <Card className="neon-border-cyan p-6 md:p-8 bg-card/50 backdrop-blur-sm hover:neon-border-pink transition-all duration-300 h-full hover:shadow-lg hover:shadow-neon-pink/20 cursor-pointer group">
                    <div className="text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-neon-pink neon-glow-pink mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{feature.description}</p>
                    <div className="flex items-center text-neon-cyan group-hover:text-neon-pink transition-colors">
                      Explorar <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}

      {/* Info Section */}
      <section className="py-16 md:py-24 container">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="neon-border-pink p-8 md:p-12 bg-card/50 backdrop-blur-sm">
            <h3 className="text-3xl md:text-4xl font-bold text-neon-cyan neon-glow-cyan mb-6">
              Sobre o Futurismo
            </h3>
            <p className="text-lg text-foreground/90 leading-relaxed mb-6">
              O Futurismo é um movimento artístico e literário vanguardista que surgiu na Itália no início do século XX, fundado por Filippo Tommaso Marinetti em 1909. O movimento celebrava a velocidade, a tecnologia, a violência, a juventude e a dinâmica, rejeitando o passado e abraçando a modernidade.
            </p>
            <p className="text-lg text-foreground/90 leading-relaxed">
              Explore a história, conheça os artistas principais como Umberto Boccioni e Giacomo Balla, e descubra as obras emblemáticas que definiram esse movimento revolucionário que transformou a arte moderna.
            </p>
          </Card>
        </motion.div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-16 md:py-24 container">
          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan">
              Pronto para começar?
            </h2>
            <p className="text-xl text-muted-foreground">
              Faça login para acessar toda a plataforma educacional
            </p>
            <Button
              onClick={() => setLocation('/login')}
              className="bg-black text-white border border-black hover:bg-red-600 hover:border-red-600 text-lg px-8 py-6 transition-all duration-200"
            >
              ENTRAR AGORA <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </section>
      )}
    </div>
  );
}
