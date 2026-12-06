export const languages = {
  pt: 'Português',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';

export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };

export const ui = {
  pt: {
    'site.description': 'Portfólio de João Freitas — Engenheiro de Software backend (C#, .NET, AWS, Kafka) focado em modernização de legados e microsserviços, em Belo Horizonte.',
    'nav.about': 'Sobre',
    'nav.projects': 'Projetos',
    'nav.experience': 'Experiência',
    'nav.blog': 'Blog',
    'nav.contact': 'Contato',
    'theme.toggle': 'Alternar tema',
    'lang.switch': 'Switch to English',
    'hero.greeting': 'Olá, eu sou',
    'hero.cta.projects': 'Ver projetos',
    'hero.cta.contact': 'Fale comigo',
    'cv.download': 'Baixar currículo (PDF)',
    'about.title': 'Sobre mim',
    'projects.title': 'Projetos',
    'projects.repo': 'Código',
    'projects.demo': 'Demo',
    'projects.private': 'Código privado',
    'experience.title': 'Experiência',
    'experience.present': 'Atual',
    'experience.client': 'cliente',
    'education.title': 'Formação',
    'languages.title': 'Idiomas',
    'volunteering.title': 'Voluntariado e comunidade',
    'skills.title': 'Tecnologias',
    'blog.title': 'Blog',
    'blog.latest': 'Últimos posts',
    'blog.all': 'Ver todos os posts →',
    'blog.empty': 'Nenhum post publicado ainda.',
    'blog.back': '← Voltar para o blog',
    'contact.title': 'Contato',
    'contact.text': 'Quer conversar sobre uma oportunidade, um projeto ou engenharia de backend? Me mande uma mensagem.',
    'contact.email': 'Enviar e-mail',
    'footer.built': 'Feito com Astro e Tailwind.',
  },
  en: {
    'site.description': 'Portfolio of João Freitas — backend Software Engineer (C#, .NET, AWS, Kafka) focused on legacy modernization and microservices, based in Belo Horizonte, Brazil.',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'theme.toggle': 'Toggle theme',
    'lang.switch': 'Mudar para Português',
    'hero.greeting': "Hi, I'm",
    'hero.cta.projects': 'See projects',
    'hero.cta.contact': 'Get in touch',
    'cv.download': 'Download resume (PDF)',
    'about.title': 'About me',
    'projects.title': 'Projects',
    'projects.repo': 'Code',
    'projects.demo': 'Demo',
    'projects.private': 'Private code',
    'experience.title': 'Experience',
    'experience.present': 'Present',
    'experience.client': 'client:',
    'education.title': 'Education',
    'languages.title': 'Languages',
    'volunteering.title': 'Volunteering & community',
    'skills.title': 'Tech stack',
    'blog.title': 'Blog',
    'blog.latest': 'Latest posts',
    'blog.all': 'See all posts →',
    'blog.empty': 'No posts published yet.',
    'blog.back': '← Back to blog',
    'contact.title': 'Contact',
    'contact.text': 'Want to talk about an opportunity, a project or backend engineering? Send me a message.',
    'contact.email': 'Send email',
    'footer.built': 'Built with Astro and Tailwind.',
  },
} as const;

export type UIKey = keyof (typeof ui)['pt'];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first in languages ? (first as Lang) : defaultLang;
}

/** Monta um caminho localizado: localizePath('en', '/blog') -> '/en/blog' */
export function localizePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Remove o prefixo de idioma de um pathname. */
export function stripLang(pathname: string): string {
  const parts = pathname.split('/');
  if (parts[1] in languages) parts.splice(1, 1);
  return parts.join('/') || '/';
}

/** Localized string helper for data files: { pt: '...', en: '...' } */
export type Localized<T = string> = Record<Lang, T>;
