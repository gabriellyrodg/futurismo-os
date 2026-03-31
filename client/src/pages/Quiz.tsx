import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';
import { toast } from 'sonner';

export default function Quiz() {
  const { user } = useAuth();
  const { data: questions, isLoading } = trpc.quiz.getQuestions.useQuery({ limit: 10 });
  const submitAnswer = trpc.quiz.submitAnswer.useMutation();
  const utils = trpc.useUtils();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [totalScore, setTotalScore] = useState(0);

  const handleSubmitAnswer = async () => {
    if (selectedAnswer === null || !questions) return;

    try {
      const res = await submitAnswer.mutateAsync({
        questionId: questions[currentQuestion].id,
        selectedOptionIndex: selectedAnswer,
      });
      setResult(res);
      setAnswered(true);
      
      // Add points if correct
      if (res.isCorrect) {
        const points = 25;
        setTotalScore(prev => prev + points);
        toast.success(`✓ +${points} pontos!`);
        await utils.user.getProfile.invalidate();
      } else {
        toast.error('✗ Resposta incorreta');
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      toast.error('Erro ao enviar resposta');
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < (questions?.length || 0) - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
      setResult(null);
    }
  };

  if (isLoading) return <div className="container py-8 text-neon-cyan">Carregando perguntas...</div>;
  if (!questions || questions.length === 0) return <div className="container py-8 text-neon-pink">Nenhuma pergunta disponível</div>;

  const question = questions[currentQuestion];
  
  // Parse options - handle both string and array formats
  let options: string[] = [];
  try {
    if (typeof question.options === 'string') {
      options = JSON.parse(question.options);
    } else if (Array.isArray(question.options)) {
      options = question.options;
    }
  } catch (e) {
    console.error('Error parsing options:', e);
    options = [];
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <div className="container py-8 md:py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan mb-4">
            🧠 QUIZ FUTURISTA
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Teste seus conhecimentos sobre o movimento futurista italiano
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {/* Main Quiz Area */}
          <div className="md:col-span-2">
            <Card className="neon-border-cyan p-6 md:p-8 bg-card/50 backdrop-blur-sm">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-neon-cyan font-mono">Pergunta {currentQuestion + 1} de {questions.length}</span>
                  <span className="text-sm text-neon-pink font-mono">{totalScore} pts</span>
                </div>
                <div className="w-full bg-background/50 rounded h-2 border border-neon-cyan/30 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-neon-cyan to-neon-pink"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    style={{ boxShadow: '0 0 10px rgba(0, 217, 255, 0.8)' }}
                  />
                </div>
              </div>

              {/* Question */}
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-neon-pink neon-glow-pink mb-6">
                  {question.question}
                </h2>

                {/* Difficulty Badge */}
                <div className="mb-6">
                  <span className={`text-xs font-mono px-3 py-1 rounded border ${
                    question.difficulty === 'easy' ? 'border-neon-green/50 text-neon-green' :
                    question.difficulty === 'medium' ? 'border-neon-cyan/50 text-neon-cyan' :
                    'border-neon-pink/50 text-neon-pink'
                  }`}>
                    {question.difficulty === 'easy' ? '⚡ FÁCIL' :
                     question.difficulty === 'medium' ? '⚡⚡ MÉDIO' :
                     '⚡⚡⚡ DIFÍCIL'}
                  </span>
                </div>

                {/* Options */}
                <div className="space-y-3 mb-6">
                  {options.map((option: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => !answered && setSelectedAnswer(index)}
                      disabled={answered}
                      className={`w-full p-4 rounded text-left transition-all ${
                        selectedAnswer === index
                          ? 'neon-border-cyan bg-neon-cyan/10'
                          : 'border border-neon-cyan/30 hover:border-neon-cyan/60 hover:bg-neon-cyan/5'
                      } ${answered ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${
                        answered && result?.isCorrect && selectedAnswer === result?.correctOptionIndex ? 'border-neon-green/50 bg-neon-green/10' :
                        answered && selectedAnswer === index && !result?.isCorrect ? 'border-neon-pink/50 bg-neon-pink/10' :
                        ''}
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-neon-cyan font-mono">
                          {String.fromCharCode(65 + index)}.
                        </span>
                        <span className="text-foreground">{option}</span>
                        {answered && result?.isCorrect && selectedAnswer === result?.correctOptionIndex && (
                          <span className="ml-auto text-neon-green">✓</span>
                        )}
                        {answered && selectedAnswer === index && !result?.isCorrect && (
                          <span className="ml-auto text-neon-pink">✗</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Feedback */}
                {answered && result && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded border mb-6 ${
                      result.isCorrect
                        ? 'border-neon-green/50 bg-neon-green/10 text-neon-green'
                        : 'border-neon-pink/50 bg-neon-pink/10 text-neon-pink'
                    }`}
                  >
                    <p className="font-bold mb-2">
                      {result.isCorrect ? '✓ Correto!' : '✗ Incorreto'}
                    </p>
                    <p className="text-sm">{result.explanation}</p>
                  </motion.div>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  {!answered ? (
                    <Button
                      onClick={handleSubmitAnswer}
                      disabled={selectedAnswer === null || submitAnswer.isPending}
                      className="flex-1 btn-blue"
                    >
                      {submitAnswer.isPending ? 'ENVIANDO...' : 'RESPONDER'}
                    </Button>
                  ) : (
                    <Button
                      onClick={handleNextQuestion}
                      disabled={currentQuestion === questions.length - 1}
                      className="flex-1 btn-blue"
                    >
                      {currentQuestion === questions.length - 1 ? 'QUIZ COMPLETO ✓' : 'PRÓXIMA'}
                    </Button>
                  )}
                </div>
              </motion.div>
            </Card>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-4">
            <Card className="neon-border-cyan p-4 md:p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-neon-pink neon-glow-pink mb-4">ESTATÍSTICAS</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Pergunta Atual</p>
                  <p className="text-2xl font-bold text-neon-cyan">{currentQuestion + 1}/{questions.length}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pontos Totais</p>
                  <p className="text-2xl font-bold text-neon-pink">{totalScore}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Progresso</p>
                  <p className="text-2xl font-bold text-neon-cyan">{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</p>
                </div>
              </div>
            </Card>

            <Card className="neon-border-cyan p-4 md:p-6 bg-card/50 backdrop-blur-sm hidden md:block">
              <h3 className="text-lg font-bold text-neon-cyan neon-glow-cyan mb-3">DICA</h3>
              <p className="text-sm text-muted-foreground">
                Responda corretamente para ganhar 25 pontos! Dificuldade maior = mais desafio.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
