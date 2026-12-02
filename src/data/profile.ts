import type { Localized } from '../i18n/ui';

export const profile = {
  name: 'João Freitas',
  handle: 'ojoaobr',
  role: {
    pt: 'Engenheiro de Software',
    en: 'Software Engineer',
  } satisfies Localized,
  tagline: {
    pt: 'Construo sistemas backend corporativos com C#, .NET e AWS — escaláveis, observáveis e feitos para durar.',
    en: 'I build enterprise backend systems with C#, .NET and AWS — scalable, observable and built to last.',
  } satisfies Localized,
  about: {
    pt: [
      'Sou Engenheiro de Software com 5 anos de experiência em .NET, atualmente desenvolvendo sistemas de backend na maior empresa de aluguel de veículos da América Latina. Trabalho em soluções que sustentam operações críticas de negócio: sistemas de mensageria com RabbitMQ e Kafka para processamento de eventos em alto volume, otimização de bancos SQL e MongoDB, monitoramento com Datadog e modernização de aplicações legadas.',
      'Comecei como estagiário desenvolvendo frontends em React e evoluí para a engenharia de backend em nível corporativo, aplicando arquitetura limpa, automação e padrões de projeto. Hoje também lidero iniciativas de modernização, como a migração de sistemas de .NET Framework para .NET Core. Gosto de ambientes ágeis e colaboro diariamente com times grandes usando Scrum e GitFlow.',
    ],
    en: [
      "I'm a Software Engineer with 5 years of .NET experience, currently building backend systems at Latin America's largest car rental company. I work on solutions that power critical business operations: messaging systems with RabbitMQ and Kafka for high-volume event processing, SQL and MongoDB performance tuning, monitoring with Datadog, and modernizing legacy applications.",
      'I started as an intern building React frontends and grew into enterprise-level backend engineering, applying clean architecture, automation and design patterns. Today I also lead modernization initiatives, such as migrating systems from .NET Framework to .NET Core. I thrive in agile environments, collaborating daily with large teams using Scrum and GitFlow.',
    ],
  } satisfies Localized<string[]>,
  location: { pt: 'Belo Horizonte, MG — Brasil', en: 'Belo Horizonte, MG — Brazil' } satisfies Localized,
  email: { pt: 'contato@ojoaobr.dev', en: 'contact@ojoaobr.dev' } satisfies Localized,
  socials: [
    { label: 'GitHub', href: 'https://github.com/ojoaobr' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ojoaobr' },
  ],
};

export type Experience = {
  company: string;
  /** Ex.: consultoria por meio da qual a posição foi alocada */
  via?: string;
  role: Localized;
  start: string; // 'YYYY-MM'
  end?: string; // vazio = posição atual
  description?: Localized<string[]>;
  tech?: string[];
};

export const experience: Experience[] = [
  {
    company: 'Localiza',
    via: 'Framework Digital',
    role: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
    start: '2023-11',
    description: {
      pt: [
        'Liderei a evolução dos sistemas de disponibilidade da frota em 3 países da América Latina, aumentando em 40% a adesão aos sistemas de cálculo de disponibilidade.',
        'Desenvolvi um cockpit que centraliza as informações do time de negócio para a tomada de decisões, unificando 4 sistemas paralelos em 1.',
        'Liderei uma equipe recém-formada na migração de sistemas de .NET Framework para .NET Core, melhorando o desempenho de processamento e reduzindo em até 15% os custos de hospedagem.',
        'Participei de decisões de arquitetura na modernização de sistemas legados, com foco em desempenho e manutenibilidade, resultando em 25% de ganho de eficiência nos serviços.',
        'Corrigi um alto volume de vulnerabilidades críticas, aumentando a segurança e a conformidade das aplicações.',
        'Automatizei um fluxo de processamento manual, poupando até 1 hora diária do time de negócio.',
      ],
      en: [
        'Led the evolution of fleet availability systems across 3 Latin American countries, increasing adoption of the availability calculation systems by 40%.',
        'Built a cockpit that centralizes information for the business team’s decision-making, consolidating 4 parallel systems into 1.',
        'Led a newly formed team migrating systems from .NET Framework to .NET Core, improving processing performance and cutting hosting costs by up to 15%.',
        'Took part in architecture decisions for legacy modernization, focused on performance and maintainability, delivering a 25% gain in service efficiency.',
        'Fixed a high volume of critical vulnerabilities, strengthening application security and compliance.',
        'Automated a manual processing workflow, saving the business team up to 1 hour per day.',
      ],
    },
    tech: ['C#', '.NET Core', 'RabbitMQ', 'Kafka', 'Amazon EKS', 'Datadog', 'Azure DevOps'],
  },
  {
    company: 'Localiza',
    via: 'Framework Digital',
    role: { pt: 'Engenheiro de Software Júnior', en: 'Junior Software Engineer' },
    start: '2021-07',
    end: '2023-11',
    description: {
      pt: [
        'Desenvolvi uma arquitetura de microsserviços para emissão de faturamento, eliminando a necessidade de um recurso dedicado à sustentação e aumentando em até 40% a eficiência da equipe.',
        'Migrei projetos monolíticos para microsserviços, reduzindo em 85% o tempo de integração de registros com o SAP.',
        'Modernizei sistemas web, unificando o acesso a registros e reduzindo em até 2 horas diárias o tempo de análise do time de produtos.',
      ],
      en: [
        'Designed a microservices architecture for invoice issuing, removing the need for a dedicated support resource and improving team efficiency by up to 40%.',
        'Migrated monolithic projects to microservices, cutting record integration time with SAP by 85%.',
        'Modernized web systems, unifying access to records and saving the product team up to 2 hours of analysis per day.',
      ],
    },
    tech: ['C#', '.NET Core', 'Microservices', 'SQL Server', 'JavaScript'],
  },
  {
    company: 'Líder Aviação',
    via: 'Framework Digital',
    role: { pt: 'Estagiário em Engenharia de Software', en: 'Software Engineer Intern' },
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
];

export const education: { school: string; degree: Localized; period: string }[] = [
  {
    school: 'FIAP',
    degree: { pt: 'Bacharelado em Ciência da Computação', en: "Bachelor's Degree in Computer Science" },
    period: '2026 — 2029',
  },
  {
    school: 'Colégio COTEMIG',
    degree: { pt: 'Curso Técnico em Desenvolvimento Web e Mobile', en: 'Technical Course in Web and Mobile Development' },
    period: '2018 — 2020',
  },
];

export const skills: { group: Localized; items: string[] }[] = [
  { group: { pt: 'Backend', en: 'Backend' }, items: ['C#', '.NET Core', '.NET Framework', 'ASP.NET', 'Python'] },
  { group: { pt: 'Mensageria e dados', en: 'Messaging & data' }, items: ['RabbitMQ', 'Kafka', 'SQL Server', 'Oracle', 'MySQL', 'MongoDB', 'Redis'] },
  { group: { pt: 'Cloud e infraestrutura', en: 'Cloud & infrastructure' }, items: ['AWS', 'Amazon EKS', 'Docker', 'Terraform', 'Apigee', 'Azure DevOps', 'CI/CD'] },
  { group: { pt: 'Observabilidade e testes', en: 'Observability & testing' }, items: ['Datadog', 'Grafana', 'xUnit', 'Gatling'] },
  { group: { pt: 'Frontend', en: 'Frontend' }, items: ['React', 'TypeScript', 'JavaScript', 'SCSS'] },
  { group: { pt: 'Arquitetura e práticas', en: 'Architecture & practices' }, items: ['Clean Architecture', 'Hexagonal Architecture', 'SOLID', 'Microservices', 'Scrum', 'Kanban', 'GitFlow'] },
  { group: { pt: 'IA', en: 'AI' }, items: ['Claude', 'GitHub Copilot', 'AI-assisted development'] },
];
