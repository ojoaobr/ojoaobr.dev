import type { Localized } from '../i18n/ui';

export const profile = {
  name: 'João Freitas',
  handle: 'ojoaobr',
  role: {
    pt: 'Engenheiro de Software',
    en: 'Software Engineer',
  } satisfies Localized,
  tagline: {
    pt: 'Engenheiro backend C#/.NET especializado em modernização de sistemas legados e serviços de alto volume orientados a eventos, com Kafka, RabbitMQ e AWS.',
    en: 'C#/.NET backend engineer specializing in legacy modernization and high-volume, event-driven services with Kafka, RabbitMQ and AWS.',
  } satisfies Localized,
  about: {
    pt: [
      'Sou Engenheiro de Software backend com mais de 5 anos de experiência construindo sistemas críticos na Localiza, a maior locadora de veículos da América Latina. Meu foco é modernizar sistemas legados e construir serviços de alto volume orientados a eventos. Também tenho experiência no setor de faturamento: cálculo, emissão de boletos e geração de cobrança.',
      'Evoluí os sistemas de disponibilidade de frota em 3 países, com aumento de 40% na adesão; processo eventos em alto volume com RabbitMQ e Kafka; migrei monólitos para microsserviços (−85% no tempo de integração com o SAP) e conduzi tecnicamente a migração de .NET Framework para .NET Core (−15% no custo de hospedagem). No dia a dia também otimizo SQL Server e MongoDB, cuido da observabilidade com Datadog e corrijo vulnerabilidades críticas.',
      'Comecei como estagiário em React e evoluí para a engenharia backend corporativa, aplicando Clean e Hexagonal Architecture. Trabalho diariamente com times grandes usando Scrum e GitFlow.',
    ],
    en: [
      "I'm a backend Software Engineer with 5+ years building business-critical systems at Localiza, Latin America's largest car rental company. I focus on modernizing legacy systems and building high-volume, event-driven services. I also have experience in the billing domain: charge calculation, issuing boletos (Brazilian payment slips) and generating invoices.",
      "I've evolved fleet availability systems across 3 countries, growing adoption by 40%; I process high-volume events with RabbitMQ and Kafka; I migrated monoliths to microservices (−85% SAP integration time) and spearheaded the move from .NET Framework to .NET Core (−15% hosting costs). Day to day I also tune SQL Server and MongoDB, own observability with Datadog and remediate critical security vulnerabilities.",
      'I started as a React intern and grew into enterprise backend engineering, applying Clean Architecture and Hexagonal Architecture. I work daily with large teams using Scrum and GitFlow.',
    ],
  } satisfies Localized<string[]>,
  location: { pt: 'Belo Horizonte, MG — Brasil', en: 'Belo Horizonte, MG — Brazil' } satisfies Localized,
  email: { pt: 'contato@ojoaobr.dev', en: 'contact@ojoaobr.dev' } satisfies Localized,
  /** PDFs servidos a partir de public/cv/ */
  cv: { pt: '/cv/Joao_Freitas_Curriculo.pdf', en: '/cv/Joao_Freitas_Resume.pdf' } satisfies Localized,
  socials: [
    { label: 'GitHub', href: 'https://github.com/ojoaobr' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ojoaobr' },
  ],
};

export type Role = {
  title: Localized;
  /** Cliente para o qual o cargo foi exercido */
  client?: string;
  start: string; // 'YYYY-MM'
  end?: string; // vazio = posição atual
  description?: Localized<string[]>;
  tech?: string[];
};

/** Um empregador com os cargos ocupados, do mais recente para o mais antigo. */
export type Experience = {
  company: string;
  roles: Role[];
};

export const volunteering: { org: string; role: Localized; start: string; end?: string; description: Localized }[] = [
  {
    org: 'Acelera Hub',
    role: { pt: 'Participante voluntário · Grupo de estudos', en: 'Volunteer member · Study group' },
    start: '2026-03',
    description: {
      pt: 'Grupo de estudos sobre novas tecnologias. Dedico parte do meu tempo livre a estudar, construir projetos pessoais e trocar conhecimento com outros desenvolvedores.',
      en: 'Study group on new technologies. I spend part of my free time learning, building personal projects and sharing knowledge with other developers.',
    },
  },
];

export const experience: Experience[] = [
  {
    company: 'Framework Digital',
    roles: [
      {
        title: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
        client: 'Localiza',
        start: '2023-11',
        description: {
          pt: [
            'Conduzi tecnicamente a migração de monólitos .NET Framework para microsserviços .NET Core, aplicando Hexagonal Architecture e SOLID — com 15% menos custo de hospedagem e 25% menos latência nos serviços.',
            'Desenvolvi um painel de apoio à decisão que unificou 4 sistemas paralelos em 1, com React no frontend e .NET Core, MongoDB, Redis e RabbitMQ no backend, usado por 14 pessoas do time de operações e poupando cerca de 40 minutos por pessoa por dia (~9 horas diárias do time).',
            'Evoluí os sistemas de disponibilidade da frota em 3 países da América Latina, utilizando .NET Core, RabbitMQ, Redis e MongoDB, aumentando em 40% a adesão aos sistemas de cálculo de disponibilidade.',
            'Corrigi vulnerabilidades de segurança de diversas severidades, incluindo críticas, em várias aplicações de produção, fortalecendo a segurança e a conformidade.',
            'Automatizei um fluxo manual com um CronJob do Kubernetes em .NET Core, poupando até 1 hora diária do time de operações.',
          ],
          en: [
            'Spearheaded the migration of .NET Framework monoliths to .NET Core microservices, applying Hexagonal Architecture and SOLID principles — yielding 15% lower hosting costs and 25% lower service latency.',
            'Built a decision-support dashboard consolidating 4 parallel systems into 1, with React on the frontend and .NET Core, MongoDB, Redis, and RabbitMQ on the backend, used by 14 people on the operations team and saving about 40 minutes per person per day (~9 hours of team time daily).',
            'Enhanced fleet availability systems across 3 Latin American countries using .NET Core, RabbitMQ, Redis, and MongoDB, increasing adoption of the availability calculation systems by 40%.',
            'Remediated security vulnerabilities of varying severity, including critical ones, across multiple production applications, strengthening security posture and compliance.',
            'Automated a manual workflow with a scheduled Kubernetes CronJob in .NET Core, saving the operations team up to 1 hour per day.',
          ],
        },
        tech: ['C#', '.NET Core', '.NET Framework', 'AWS (EKS)', 'Kubernetes', 'Docker', 'Kafka', 'RabbitMQ', 'SQL Server', 'MongoDB', 'Redis', 'Datadog', 'React', 'GitHub Copilot'],
      },
      {
        title: { pt: 'Engenheiro de Software Júnior', en: 'Junior Software Engineer' },
        client: 'Localiza',
        start: '2021-07',
        end: '2023-11',
        description: {
          pt: [
            'Projetei uma arquitetura de microsserviços para emissão de faturamento, eliminando a necessidade de um profissional dedicado à sustentação e aumentando em até 40% a eficiência da equipe.',
            'Migrei projetos monolíticos para microsserviços, reduzindo em 85% o tempo de integração de registros com o SAP.',
            'Mantive e migrei sistemas que faziam requisições SOAP para requisições REST.',
            'Modernizei sistemas web ASP.NET MVC para React, unificando o acesso a registros e reduzindo em até 2 horas diárias o tempo de análise do time de operações.',
          ],
          en: [
            'Designed a microservices architecture for invoicing, removing the need for a dedicated production support engineer and improving team efficiency by up to 40%.',
            'Migrated monolithic projects to microservices, cutting record integration time with SAP by 85%.',
            'Maintained and migrated systems from SOAP-based to REST-based requests.',
            'Modernized ASP.NET MVC web applications to React, unifying access to records and saving the operations team up to 2 hours of analysis per day.',
          ],
        },
        tech: ['C#', '.NET Core', '.NET Framework', 'ASP.NET MVC', 'SQL Server', 'SOAP', 'REST', 'SAP', 'Datadog', 'React'],
      },
      {
        title: { pt: 'Estagiário em Engenharia de Software', en: 'Software Engineering Intern' },
        client: 'Líder Aviação',
        start: '2021-04',
        end: '2021-07',
        description: {
          pt: [
            'Desenvolvi interfaces web responsivas com React, TypeScript e SCSS.',
            'Integrei APIs RESTful para busca e renderização de dados nas aplicações front-end.',
          ],
          en: [
            'Developed responsive web interfaces with React, TypeScript and SCSS.',
            'Integrated RESTful APIs for data retrieval and rendering across front-end applications.',
          ],
        },
        tech: ['React', 'TypeScript', 'SCSS', 'REST'],
      },
    ],
  },
];

export const education: { school: string; degree: Localized; period: string }[] = [
  {
    school: 'FIAP',
    degree: { pt: 'Bacharelado em Ciência da Computação', en: "Bachelor's Degree in Computer Science" },
    period: '2026 — 2029',
  },
  {
    school: 'Colégio COTEMIG',
    degree: { pt: 'Curso Técnico em Desenvolvimento Web e Mobile', en: 'Technical Diploma in Web and Mobile Development' },
    period: '2018 — 2020',
  },
];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
  { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Intermediário (B1)', en: 'Intermediate (B1)' } },
];

export const skills: { group: Localized; items: string[] }[] = [
  { group: { pt: 'Backend', en: 'Backend' }, items: ['C#', '.NET Core', '.NET Framework', 'ASP.NET', 'Python'] },
  { group: { pt: 'Mensageria e dados', en: 'Messaging & data' }, items: ['RabbitMQ', 'Kafka', 'SQL Server', 'Oracle', 'MySQL', 'MongoDB', 'Redis'] },
  { group: { pt: 'Cloud e infraestrutura', en: 'Cloud & infrastructure' }, items: ['AWS', 'Amazon EKS', 'Kubernetes', 'Docker', 'Terraform', 'Azure DevOps', 'CI/CD', 'Git', 'GitHub'] },
  { group: { pt: 'Observabilidade e testes', en: 'Observability & testing' }, items: ['Datadog', 'Grafana', 'xUnit', 'Gatling'] },
  { group: { pt: 'Frontend', en: 'Frontend' }, items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS'] },
  { group: { pt: 'Arquitetura e práticas', en: 'Architecture & practices' }, items: ['Clean Architecture', 'Hexagonal Architecture', 'SOLID', 'Microservices', 'Scrum', 'Kanban', 'GitFlow'] },
  { group: { pt: 'IA', en: 'AI' }, items: ['Claude', 'GitHub Copilot', 'AI-assisted development'] },
];
