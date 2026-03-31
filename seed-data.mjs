import { drizzle } from 'drizzle-orm/mysql2';
import { educationalModules, quizQuestions } from './drizzle/schema.ts';

const db = drizzle(process.env.DATABASE_URL);

const educationalContent = [
  {
    title: 'História do Futurismo',
    description: 'Origem e contexto do movimento vanguardista futurista italiano',
    category: 'history',
    content: `O Futurismo é um movimento artístico e literário que surgiu na Itália no início do século XX, fundado por Filippo Tommaso Marinetti em 1909. O movimento celebrava a velocidade, a tecnologia, a violência, a juventude e a dinâmica, rejeitando o passado e abraçando a modernidade.

O Manifesto Futurista, publicado em 1909, declarava a morte da arte tradicional e a necessidade de destruir museus, bibliotecas e academias. Os futuristas acreditavam que a arte deveria refletir a energia e a velocidade da vida moderna.

O movimento se estendeu por toda a Europa, influenciando artes visuais, literatura, música, teatro e até política. Apesar de sua dissolução após a Segunda Guerra Mundial, o Futurismo deixou um legado duradouro na arte moderna.`,
    order: 1,
  },
  {
    title: 'Filippo Tommaso Marinetti',
    description: 'Fundador do movimento futurista italiano',
    category: 'marinetti',
    content: `Filippo Tommaso Marinetti (1876-1944) foi um poeta, editor e ideólogo italiano que fundou o movimento Futurista. Nascido em Alexandria, Egito, Marinetti era um intelectual apaixonado pela modernidade e pela transformação social através da arte.

Em 1909, Marinetti publicou o Manifesto Futurista no jornal francês Le Figaro, que se tornou o documento fundador do movimento. Ele promoveu a ideia de que a arte deveria celebrar a velocidade, a tecnologia e a energia da vida moderna.

Marinetti foi um escritor prolífico, criando poesia, prosa e peças teatrais que exploravam os temas futuristas. Sua influência se estendeu além das artes visuais, impactando a literatura, o teatro e até mesmo a política italiana.`,
    order: 2,
  },
  {
    title: 'Umberto Boccioni',
    description: 'Pintor e escultor futurista italiano',
    category: 'boccioni',
    content: `Umberto Boccioni (1882-1916) foi um pintor e escultor italiano que se tornou uma figura central do movimento Futurista. Suas obras exploravam o movimento, a dinâmica e a energia através de formas abstratas e cores vibrantes.

Boccioni é mais conhecido por sua escultura "Formas Únicas da Continuidade no Espaço" (1913), que se tornou um ícone do Futurismo. A obra representa o movimento e a velocidade através de formas fluidas e abstratas.

Suas pinturas, como "A Cidade Desperta" e "Dinamismo de um Corpo Humano", exploram a fragmentação e a sobreposição de formas para capturar a sensação de movimento e energia. Boccioni morreu jovem, aos 34 anos, em um acidente de cavalo.`,
    order: 3,
  },
  {
    title: 'Giacomo Balla',
    description: 'Pintor futurista italiano',
    category: 'balla',
    content: `Giacomo Balla (1871-1958) foi um pintor italiano que se tornou um dos principais artistas do movimento Futurista. Suas obras exploravam a luz, o movimento e a dinâmica através de técnicas inovadoras de pintura.

Balla é mais conhecido por sua série de pinturas sobre movimento, incluindo "Dinamismo de um Cachorro na Coleira" (1912), que captura o movimento de um cachorro e sua dona em uma composição dinâmica e fragmentada.

Suas obras exploram a decomposição do movimento em múltiplas imagens, criando um senso de velocidade e energia. Balla também trabalhou com design, criando móveis e objetos que refletiam os princípios futuristas.`,
    order: 4,
  },
  {
    title: 'Obras Emblemáticas',
    description: 'Principais obras do movimento futurista',
    category: 'works',
    content: `"Formas Únicas da Continuidade no Espaço" (1913) - Umberto Boccioni
Esta escultura de bronze é uma das obras mais icônicas do Futurismo. Representa uma figura humana em movimento, com formas fluidas e abstratas que sugerem velocidade e dinâmica.

"Dinamismo de um Cachorro na Coleira" (1912) - Giacomo Balla
Esta pintura captura o movimento de um cachorro e sua dona em uma composição fragmentada. As múltiplas imagens do cachorro e da coleira criam um senso de movimento e energia.

"A Cidade Desperta" (1910-1911) - Umberto Boccioni
Esta pintura retrata uma cena urbana dinâmica com formas fragmentadas e cores vibrantes. A obra captura a energia e o caos da vida moderna urbana.`,
    order: 5,
  },
];

const quizData = [
  {
    question: 'Em que ano foi fundado o movimento Futurista?',
    options: ['1905', '1909', '1912', '1915'],
    correctOptionIndex: 1,
    explanation: 'O Futurismo foi fundado em 1909 por Filippo Tommaso Marinetti com a publicação do Manifesto Futurista.',
    difficulty: 'easy',
    category: 'history',
  },
  {
    question: 'Quem foi o fundador do movimento Futurista?',
    options: ['Umberto Boccioni', 'Filippo Tommaso Marinetti', 'Giacomo Balla', 'Pablo Picasso'],
    correctOptionIndex: 1,
    explanation: 'Filippo Tommaso Marinetti fundou o movimento Futurista e publicou o Manifesto Futurista em 1909.',
    difficulty: 'easy',
    category: 'marinetti',
  },
  {
    question: 'Qual é a obra mais famosa de Umberto Boccioni?',
    options: ['Dinamismo de um Cachorro na Coleira', 'Formas Únicas da Continuidade no Espaço', 'A Cidade Desperta', 'Composição Dinâmica'],
    correctOptionIndex: 1,
    explanation: '"Formas Únicas da Continuidade no Espaço" é uma escultura icônica que representa o movimento e a velocidade.',
    difficulty: 'medium',
    category: 'boccioni',
  },
  {
    question: 'Qual obra de Giacomo Balla captura o movimento de um cachorro e sua dona?',
    options: ['Dinamismo de um Cachorro na Coleira', 'Formas Únicas da Continuidade no Espaço', 'Composição Urbana', 'Movimento Abstrato'],
    correctOptionIndex: 0,
    explanation: '"Dinamismo de um Cachorro na Coleira" é uma pintura que explora a decomposição do movimento em múltiplas imagens.',
    difficulty: 'medium',
    category: 'balla',
  },
  {
    question: 'Qual era o principal tema celebrado pelo movimento Futurista?',
    options: ['Natureza e paisagem', 'Velocidade, tecnologia e energia', 'Religião e espiritualidade', 'Tradição e passado'],
    correctOptionIndex: 1,
    explanation: 'O Futurismo celebrava a velocidade, a tecnologia, a violência, a juventude e a dinâmica da vida moderna.',
    difficulty: 'easy',
    category: 'history',
  },
  {
    question: 'Em que ano Marinetti publicou o Manifesto Futurista?',
    options: ['1905', '1908', '1909', '1910'],
    correctOptionIndex: 2,
    explanation: 'O Manifesto Futurista foi publicado em 1909 no jornal francês Le Figaro.',
    difficulty: 'medium',
    category: 'marinetti',
  },
  {
    question: 'Qual era a atitude do Futurismo em relação aos museus e academias?',
    options: ['Apoio total', 'Indiferença', 'Destruição e rejeição', 'Reforma gradual'],
    correctOptionIndex: 2,
    explanation: 'O Manifesto Futurista declarava a necessidade de destruir museus, bibliotecas e academias como símbolos do passado.',
    difficulty: 'hard',
    category: 'history',
  },
  {
    question: 'Em que idade Umberto Boccioni morreu?',
    options: ['28 anos', '32 anos', '34 anos', '38 anos'],
    correctOptionIndex: 2,
    explanation: 'Umberto Boccioni morreu aos 34 anos em um acidente de cavalo.',
    difficulty: 'hard',
    category: 'boccioni',
  },
  {
    question: 'Qual período Giacomo Balla explorou em suas obras?',
    options: ['Luz e cor estática', 'Luz, movimento e dinâmica', 'Formas geométricas puras', 'Abstração total'],
    correctOptionIndex: 1,
    explanation: 'Giacomo Balla explorava a luz, o movimento e a dinâmica através de técnicas inovadoras de pintura.',
    difficulty: 'medium',
    category: 'balla',
  },
  {
    question: 'Qual é a característica principal da escultura "Formas Únicas da Continuidade no Espaço"?',
    options: ['Formas geométricas rígidas', 'Formas fluidas que sugerem movimento', 'Cores vibrantes', 'Tamanho monumental'],
    correctOptionIndex: 1,
    explanation: 'A escultura representa o movimento e a velocidade através de formas fluidas e abstratas.',
    difficulty: 'medium',
    category: 'works',
  },
];

async function seed() {
  try {
    console.log('Seeding educational modules...');
    for (const module of educationalContent) {
      await db.insert(educationalModules).values(module).catch(err => {
        if (err.message.includes('Duplicate entry')) {
          console.log(`Module "${module.title}" already exists, skipping...`);
        } else {
          throw err;
        }
      });
    }
    console.log('Educational modules seeded!');

    console.log('Seeding quiz questions...');
    for (const question of quizData) {
      await db.insert(quizQuestions).values({
        ...question,
        options: JSON.stringify(question.options),
      }).catch(err => {
        if (err.message.includes('Duplicate entry')) {
          console.log(`Question already exists, skipping...`);
        } else {
          throw err;
        }
      });
    }
    console.log('Quiz questions seeded!');

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
