import type { SkillGroup } from './types'

// Competências técnicas em alto nível, consolidadas a partir dos projetos.
// As ferramentas aparecem apenas como evidência: a competência é o que permanece
// quando a tecnologia muda.
// Nível: 1 (ouvi falar) · 2 (básico) · 3 (intermediário) · 4 (autônomo) · 5 (fluente)
export const skillGroups: SkillGroup[] = [
  {
    title: 'Engenharia de software',
    skills: [
      {
        name: 'Arquitetura de software e sistemas distribuídos',
        level: 4,
        tools: 'microsserviços, comunicação assíncrona, separação por domínio',
      },
      {
        name: 'Programação em múltiplos paradigmas e linguagens',
        level: 4,
        tools: 'Python, TypeScript/JavaScript, Java, C#',
      },
      {
        name: 'Manutenção e modernização de sistemas legados',
        level: 4,
        tools: 'atualização de frameworks e dependências em produção',
      },
      {
        name: 'Qualidade de código e testes automatizados',
        level: 3,
        tools: 'testes unitários e de integração, revisão de código',
      },
    ],
  },
  {
    title: 'Desenvolvimento de aplicações',
    skills: [
      {
        name: 'Desenvolvimento back-end e design de APIs',
        level: 4,
        tools: 'APIs REST, autenticação, ex.: Django, NestJS, Spring Boot, Express',
      },
      {
        name: 'Desenvolvimento de interfaces web',
        level: 4,
        tools: 'SPAs e componentização, ex.: React, Next.js',
      },
      {
        name: 'Aplicações desktop e mobile multiplataforma',
        level: 3,
        tools: 'ex.: Electron, Unity (Android)',
      },
      {
        name: 'Comunicação em tempo real e IoT',
        level: 3,
        tools: 'WebSocket, SSE, MQTT',
      },
    ],
  },
  {
    title: 'Dados',
    skills: [
      {
        name: 'Modelagem e projeto de bancos de dados',
        level: 4,
        tools: 'relacional e não relacional, ex.: PostgreSQL, MySQL, MongoDB',
      },
      {
        name: 'Persistência e mapeamento objeto-relacional',
        level: 4,
        tools: 'ex.: ORMs, migrações',
      },
      {
        name: 'Busca vetorial e semântica',
        level: 4,
        tools: 'embeddings, índices vetoriais, ex.: pgvector',
      },
    ],
  },
  {
    title: 'PLN e Inteligência Artificial',
    skills: [
      {
        name: 'Processamento de Linguagem Natural',
        level: 4,
        tools: 'pré-processamento, classificação de intenções, construção de corpus',
      },
      {
        name: 'Sistemas baseados em LLMs',
        level: 3,
        tools: 'RAG, integração com APIs de modelos de linguagem',
      },
    ],
  },
  {
    title: 'DevOps e infraestrutura',
    skills: [
      {
        name: 'Integração e entrega contínuas (CI/CD)',
        level: 4,
        tools: 'pipelines de build, testes e deploy, ex.: GitHub Actions',
      },
      {
        name: 'Conteinerização de aplicações',
        level: 4,
        tools: 'ex.: Docker, Docker Compose',
      },
      {
        name: 'Implantação e operação de serviços em servidores',
        level: 4,
        tools: 'Linux, proxy reverso, HTTPS',
      },
      {
        name: 'Redes de computadores',
        level: 3,
      },
    ],
  },
  {
    title: 'Processos e colaboração',
    skills: [
      {
        name: 'Metodologias ágeis',
        level: 4,
        tools: 'Scrum, gestão de backlog',
      },
      {
        name: 'Versionamento e fluxo de trabalho em equipe',
        level: 4,
        tools: 'padrões de branch, commit, merge e pull request',
      },
      {
        name: 'Mentoria técnica',
        level: 3,
        tools: 'treinamento de estagiários, disseminação de boas práticas',
      },
    ],
  },
  {
    title: 'Desenvolvimento de jogos',
    skills: [
      {
        name: 'Programação de jogos e mecânicas interativas',
        level: 4,
        tools: 'ex.: Unity, GameMaker',
      },
      {
        name: 'Publicação de aplicativos em lojas',
        level: 3,
        tools: 'ex.: Google Play',
      },
    ],
  },
]
