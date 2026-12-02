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
      'Sou Engenheiro de Software com 5 anos de experiência em .NET, atualmente desenvolvendo sistemas de backend na maior empresa de aluguel de veículos da América Latina. Trabalho em soluções que sustentam operações críticas de negócio: sistemas de mensageria com RabbitMQ e Kafka para processamento de eventos em alto volume, otimização de bancos SQL e MongoDB, monitoramento com DataDog e modernização de aplicações legadas.',
      'Comecei como estagiário desenvolvendo frontends em React e evoluí para a engenharia de backend em nível corporativo, sempre com foco em código limpo e desempenho. Gosto de ambientes ágeis e colaboro diariamente com times grandes usando Scrum e GitFlow.',
    ],
    en: [
      "I'm a Software Engineer with 5 years of .NET experience, currently building backend systems at Latin America's largest car rental company. I work on solutions that power critical business operations: messaging systems with RabbitMQ and Kafka for high-volume event processing, SQL and MongoDB performance tuning, monitoring with DataDog, and modernizing legacy applications.",
      'I started as an intern building React frontends and grew into enterprise-level backend engineering, always focused on clean code and performance. I thrive in agile environments, collaborating daily with large teams using Scrum and GitFlow.',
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
        'Arquitetei e modernizei aplicações front-end legadas com React, TypeScript e SCSS, aplicando padrões modernos e arquiteturas escaláveis.',
        'Desenvolvi aplicações back-end e APIs com C#, .NET Core e JavaScript para integração de sistemas e processamento de dados.',
        'Automatizei releases implementando pipelines de CI/CD no Azure DevOps.',
      ],
      en: [
        'Architected and modernized legacy front-end applications with React, TypeScript and SCSS, applying modern patterns and scalable architectures.',
        'Built back-end applications and APIs with C#, .NET Core and JavaScript for system integration and data processing.',
        'Automated releases by implementing CI/CD pipelines on Azure DevOps.',
      ],
    },
    tech: ['C#', '.NET Core', 'React', 'TypeScript', 'Azure DevOps'],
  },
  {
    company: 'Localiza',
    via: 'Framework Digital',
    role: { pt: 'Engenheiro de Software Júnior', en: 'Junior Software Engineer' },
    start: '2021-07',
    end: '2023-11',
    description: {
      pt: [
        'Construí e evoluí aplicações back-end com C#, .NET Core e JavaScript, atendendo requisitos de negócio e melhorando o desempenho dos sistemas.',
        'Modernizei sistemas legados com arquiteturas e design patterns atuais, aumentando a manutenibilidade e a escalabilidade.',
      ],
      en: [
        'Built and enhanced back-end applications with C#, .NET Core and JavaScript, meeting business requirements and improving system performance.',
        'Modernized legacy systems with contemporary architectures and design patterns, improving maintainability and scalability.',
      ],
    },
    tech: ['C#', '.NET Core', 'JavaScript'],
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
    degree: { pt: 'Ensino Médio Técnico em Informática', en: 'High School, Information Technology' },
    period: '2018 — 2020',
  },
];

export const skills: { group: Localized; items: string[] }[] = [
  { group: { pt: 'Backend', en: 'Backend' }, items: ['C#', '.NET Core', '.NET Framework', 'ASP.NET'] },
  { group: { pt: 'Mensageria e dados', en: 'Messaging & data' }, items: ['RabbitMQ', 'Kafka', 'SQL', 'MongoDB', 'Redis'] },
  { group: { pt: 'Cloud e observabilidade', en: 'Cloud & observability' }, items: ['AWS', 'Azure DevOps', 'CI/CD', 'DataDog'] },
  { group: { pt: 'Testes', en: 'Testing' }, items: ['xUnit', 'Gatling'] },
  { group: { pt: 'Frontend', en: 'Frontend' }, items: ['React', 'TypeScript', 'JavaScript', 'SCSS'] },
  { group: { pt: 'Práticas', en: 'Practices' }, items: ['Scrum', 'GitFlow', 'Clean Code'] },
];
