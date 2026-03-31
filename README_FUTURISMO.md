# ⚡ FUTURISMO OS - Plataforma Educacional Interativa

Uma plataforma educacional gamificada e imersiva sobre o movimento vanguardista futurista italiano, com estética cyberpunk neon/cyan e experiência mobile-first.

## 🎨 Características Principais

### 1. **Módulo Educacional Interativo**
- 5 módulos temáticos sobre futurismo italiano:
  - 📚 História do Futurismo (1909 e contexto histórico)
  - ✍️ Filippo Tommaso Marinetti (fundador e ideólogo)
  - 🎭 Umberto Boccioni (pintor e escultor)
  - 🎨 Giacomo Balla (pintor e explorador de movimento)
  - 🖼️ Obras Emblemáticas (principais criações futuristas)
- Conteúdo estruturado com descrições detalhadas
- Navegação intuitiva entre tópicos
- Animações fluidas e imersivas

### 2. **Sistema de Gamificação**
- **Pontuação**: Ganhe pontos respondendo quiz corretamente
  - Fácil: 10 pontos
  - Médio: 20 pontos
  - Difícil: 30 pontos
- **Níveis**: Progressão de 1 a 10 níveis (100 pontos por nível)
- **Energia**: Sistema de energia/stamina (0-100)
  - Regenera automaticamente ao longo do tempo
  - Necessária para participar de quiz

### 3. **Quiz Interativo**
- 10 perguntas sobre futurismo italiano
- Dificuldades variadas: Fácil, Médio, Difícil
- Feedback imediato: Correto/Incorreto com explicação
- Categorias: História, Artistas, Obras
- Validação em tempo real

### 4. **Ranking Global**
- Top 10 jogadores com pontuações mais altas
- Posição do usuário no ranking
- Atualização em tempo real
- Exibição de nível e pontuação

### 5. **HUD Futurista**
- Exibição em tempo real de:
  - Pontuação atual
  - Nível do jogador (1-10)
  - Barra de energia com animação
- Design neon/cyan com efeitos de brilho
- Sempre visível no topo da página

### 6. **Chatbot Temático**
- Assistente especializado em futurismo italiano
- Responde perguntas sobre:
  - Movimento futurista e história
  - Artistas principais (Marinetti, Boccioni, Balla)
  - Obras emblemáticas
  - Conceitos artísticos
- Integração com LLM para respostas naturais
- Histórico de conversas

### 7. **Sistema de Certificados**
- Certificados únicos gerados ao completar todos os módulos
- Personalização com dados do usuário
- Download e compartilhamento
- Imagens únicas por certificado

### 8. **Notificações ao Proprietário**
- Alertas automáticos para:
  - Jogador entra no top 10 do ranking
  - Jogador atinge nível máximo (10)
  - Novo recorde de pontuação
- Integração com sistema de notificações Manus

### 9. **Design Cyberpunk**
- Paleta neon: Cyan (#00d9ff) e Pink (#ff006e)
- Fundo preto profundo com gradientes sutis
- Tipografia geométrica (Orbitron) com efeitos de brilho
- Animações de scanlines e flicker neon
- Responsivo mobile-first
- Tema escuro otimizado para imersão

## 🚀 Como Começar

### Instalação

```bash
# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
# As variáveis são injetadas automaticamente pelo Manus

# Executar servidor de desenvolvimento
pnpm dev
```

### Acessar a Plataforma

1. Acesse `https://[seu-dominio].manus.space`
2. Clique em "ENTRAR" para fazer login com Manus OAuth
3. Explore os módulos educacionais
4. Responda quiz para ganhar pontos
5. Suba no ranking global

## 📊 Estrutura do Banco de Dados

### Tabelas Principais

- **users**: Dados de usuários e autenticação
- **educational_modules**: Conteúdo educacional (5 módulos)
- **quiz_questions**: Perguntas de quiz (10 perguntas)
- **quiz_attempts**: Histórico de tentativas de quiz
- **user_progress**: Progresso em módulos educacionais
- **certificates**: Certificados gerados
- **chat_messages**: Histórico de conversas com chatbot
- **owner_notifications**: Notificações para o proprietário

## 🎮 Como Jogar

### Fluxo Básico

1. **Autenticação**: Faça login com sua conta Manus
2. **Educação**: Leia os 5 módulos sobre futurismo
3. **Quiz**: Responda perguntas para ganhar pontos
4. **Ranking**: Compita com outros jogadores
5. **Certificado**: Complete todos os módulos para obter certificado

### Ganhar Pontos

- Responder quiz corretamente: 10-30 pontos (por dificuldade)
- Completar módulo educacional: +5 pontos
- Atingir novo nível: Bônus de 50 pontos

### Subir de Nível

- Cada 100 pontos = 1 nível
- Máximo: 10 níveis
- Desbloqueie recursos ao subir de nível

## 🛠️ Desenvolvimento

### Estrutura de Arquivos

```
futurismo-os/
├── client/
│   ├── src/
│   │   ├── pages/          # Páginas principais
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── lib/            # Utilitários (tRPC, etc)
│   │   ├── App.tsx         # Roteamento principal
│   │   └── index.css       # Estilos globais (tema cyberpunk)
│   └── public/             # Assets estáticos
├── server/
│   ├── routers.ts          # Procedures tRPC
│   ├── db.ts               # Helpers de banco de dados
│   └── *.test.ts           # Testes vitest
├── drizzle/
│   ├── schema.ts           # Definição de tabelas
│   └── migrations/         # Migrações SQL
└── seed-data.mjs           # Script para popular dados
```

### Adicionar Novo Conteúdo Educacional

1. Edite `seed-data.mjs` e adicione novo módulo em `educationalContent`
2. Execute o script de seed: `node seed-data.mjs`
3. O conteúdo aparecerá automaticamente na página de Educação

### Adicionar Novas Perguntas de Quiz

1. Edite `seed-data.mjs` e adicione pergunta em `quizData`
2. Execute o script de seed: `node seed-data.mjs`
3. A pergunta estará disponível no Quiz

### Executar Testes

```bash
# Rodar todos os testes
pnpm test

# Rodar testes em modo watch
pnpm test --watch

# Testes incluem:
# - Validação de respostas de quiz
# - Cálculo de pontos por dificuldade
# - Progressão de níveis
# - Sistema de energia
# - Ordenação de ranking
```

## 🎨 Personalização

### Alterar Cores Neon

Edite `client/src/index.css` e modifique as variáveis CSS:

```css
:root {
  --primary: oklch(0.65 0.25 0);      /* Pink neon */
  --secondary: oklch(0.7 0.25 280);   /* Cyan neon */
  --background: oklch(0.08 0.01 280); /* Preto profundo */
}
```

### Alterar Fontes

Modifique `client/index.html` para adicionar novas fontes do Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

### Ajustar Animações

Edite `client/src/index.css` para modificar keyframes:

```css
@keyframes pulse-glow {
  0%, 100% { /* Estado inicial */ }
  50% { /* Estado do meio */ }
}
```

## 📱 Responsividade

- **Mobile**: Otimizado para telas pequenas (320px+)
- **Tablet**: Layout adaptado para 768px+
- **Desktop**: Layout completo para 1024px+
- HUD compacto em mobile, expandido em desktop
- Navegação com menu hamburger em mobile

## 🔒 Segurança

- Autenticação via Manus OAuth
- Proteção de rotas com `protectedProcedure`
- Validação de entrada em todas as mutations
- Sem exposição de dados sensíveis no cliente
- Cookies HTTP-only para sessões

## 📈 Performance

- Lazy loading de componentes
- Otimização de imagens
- Caching de dados com tRPC
- Animações com GPU acceleration
- Bundle size otimizado com tree-shaking

## 🐛 Troubleshooting

### Problema: Quiz não carrega perguntas

**Solução**: Execute o script de seed:
```bash
node seed-data.mjs
```

### Problema: HUD não atualiza pontuação

**Solução**: Verifique se está autenticado e atualize a página

### Problema: Ranking não mostra usuários

**Solução**: Certifique-se de que há usuários com pontuação no banco de dados

## 📞 Suporte

Para questões sobre:
- **Futurismo italiano**: Use o Chatbot temático
- **Funcionalidades**: Consulte a documentação do Manus
- **Bugs**: Reporte no dashboard do Manus

## 📜 Licença

Projeto desenvolvido com Manus. Todos os direitos reservados.

---

**Versão**: 1.0.0  
**Data**: Março 2026  
**Plataforma**: Manus Web App Template  
**Estilo**: Cyberpunk Neon/Cyan
