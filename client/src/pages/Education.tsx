import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Education() {
  const { data: modules, isLoading } = trpc.education.getModules.useQuery();
  const markModuleComplete = trpc.education.markModuleComplete.useMutation();

  const [selectedModule, setSelectedModule] = useState<number | null>(null);

  const categories = ['history', 'marinetti', 'boccioni', 'balla', 'works'];

  const educationalContent: Record<string, any> = {
    history: {
      title: 'História do Futurismo',
      description: 'Origem e contexto do movimento vanguardista futurista italiano',
      content: `O Futurismo é um movimento artístico e literário que surgiu na Itália no início do século XX, fundado por Filippo Tommaso Marinetti em 1909. O movimento celebrava a velocidade, a tecnologia, a violência, a juventude e a dinâmica, rejeitando o passado e abraçando a modernidade.

O Manifesto Futurista, publicado em 1909, declarava a morte da arte tradicional e a necessidade de destruir museus, bibliotecas e academias. Os futuristas acreditavam que a arte deveria refletir a energia e a velocidade da vida moderna.

O movimento se estendeu por toda a Europa, influenciando artes visuais, literatura, música, teatro e até política. Apesar de sua dissolução após a Segunda Guerra Mundial, o Futurismo deixou um legado duradouro na arte moderna.`,
      image: '🎨'
    },
    marinetti: {
      title: 'Filippo Tommaso Marinetti',
      description: 'Fundador do movimento futurista italiano',
      content: `Filippo Tommaso Marinetti (1876-1944) foi um poeta, editor e ideólogo italiano que fundou o movimento Futurista. Nascido em Alexandria, Egito, Marinetti era um intelectual apaixonado pela modernidade e pela transformação social através da arte.

Em 1909, Marinetti publicou o Manifesto Futurista no jornal francês Le Figaro, que se tornou o documento fundador do movimento. Ele promoveu a ideia de que a arte deveria celebrar a velocidade, a tecnologia e a energia da vida moderna.

Marinetti foi um escritor prolífico, criando poesia, prosa e peças teatrais que exploravam os temas futuristas. Sua influência se estendeu além das artes visuais, impactando a literatura, o teatro e até mesmo a política italiana.`,
      image: '✍️'
    },
    boccioni: {
      title: 'Umberto Boccioni',
      description: 'Pintor e escultor futurista italiano',
      content: `Umberto Boccioni (1882-1916) foi um pintor e escultor italiano que se tornou uma figura central do movimento Futurista. Suas obras exploravam o movimento, a dinâmica e a energia através de formas abstratas e cores vibrantes.

Boccioni é mais conhecido por sua escultura "Formas Únicas da Continuidade no Espaço" (1913), que se tornou um ícone do Futurismo. A obra representa o movimento e a velocidade através de formas fluidas e abstratas.

Suas pinturas, como "A Cidade Desperta" e "Dinamismo de um Corpo Humano", exploram a fragmentação e a sobreposição de formas para capturar a sensação de movimento e energia. Boccioni morreu jovem, aos 34 anos, em um acidente de cavalo.`,
      image: '🎭'
    },
    balla: {
      title: 'Giacomo Balla',
      description: 'Pintor futurista italiano',
      content: `Giacomo Balla (1871-1958) foi um pintor italiano que se tornou um dos principais artistas do movimento Futurista. Suas obras exploravam a luz, o movimento e a dinâmica através de técnicas inovadoras de pintura.

Balla é conhecido por suas obras como "Dinamismo de um Cão na Coleira" e "Velocidade Abstrata", que usam linhas dinâmicas e cores vibrantes para representar movimento e velocidade.

Suas contribuições ao Futurismo incluem a exploração da abstração e da fragmentação de formas para capturar a sensação de movimento contínuo. Balla continuou pintando até sua morte em 1958, deixando um legado significativo na arte moderna.`,
      image: '🎨'
    },
    works: {
      title: 'Obras Emblemáticas',
      description: 'Principais obras do movimento futurista',
      content: `As obras emblemáticas do Futurismo incluem esculturas, pinturas e instalações que exploram movimento, velocidade e energia. Algumas das mais famosas incluem:

- "Formas Únicas da Continuidade no Espaço" de Boccioni (1913)
- "Dinamismo de um Cão na Coleira" de Balla (1912)
- "A Cidade Desperta" de Boccioni (1910)
- "Velocidade Abstrata" de Balla (1913)

Essas obras representam a essência do movimento futurista, capturando a dinâmica e a energia da vida moderna através de formas abstratas e cores vibrantes.`,
      image: '🖼️'
    }
  };

  const handleMarkComplete = async (moduleId: number) => {
    try {
      await markModuleComplete.mutateAsync({ moduleId });
    } catch (error) {
      console.error('Error marking module as complete:', error);
    }
  };

  const isModuleCompleted = (moduleId: number): boolean => {
    return modules?.some((m: any) => m.id === moduleId) ?? false;
  };

  if (isLoading) return <div className="container py-8">Carregando módulos...</div>;

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <div className="container py-8 md:py-12">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan mb-4">
            📚 MÓDULO EDUCACIONAL
          </h1>
          <p className="text-lg text-muted-foreground">
            Aprenda sobre o movimento vanguardista futurista italiano
          </p>
        </motion.div>

        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-8 bg-background/50 border border-neon-cyan/20 p-2 rounded-lg w-full">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="text-xs md:text-sm font-mono"
              >
                {educationalContent[category]?.title.split(' ')[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category, index) => {
            const content = educationalContent[category];
            return (
              <TabsContent key={category} value={category}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="neon-border-cyan p-6 md:p-8 bg-card/50 backdrop-blur-sm">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold text-neon-pink neon-glow-pink mb-2">
                          {content.image} {content.title}
                        </h2>
                        <p className="text-neon-cyan mb-4">{content.description}</p>
                        <p className="text-foreground whitespace-pre-wrap mb-6">{content.content}</p>
                        <div className="flex gap-4 items-center">
                          <Button
                            onClick={() => handleMarkComplete(index + 1)}
                            className="btn-blue"
                          >
                            {isModuleCompleted(index + 1) ? '✓ CONCLUÍDO' : 'MARCAR COMO CONCLUÍDO'}
                          </Button>
                          <span className="text-sm text-muted-foreground">
                            {isModuleCompleted(index + 1) && '✓ Módulo completado'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
}
