# ojoaobr.dev

Portfólio pessoal bilíngue (PT/EN), feito com [Astro](https://astro.build) e [Tailwind CSS](https://tailwindcss.com).

## Comandos

| Comando           | O que faz                                      |
| ----------------- | ---------------------------------------------- |
| `npm install`     | Instala as dependências                        |
| `npm run dev`     | Servidor local em `http://localhost:4321`      |
| `npm run build`   | Gera o site estático em `./dist/`              |
| `npm run preview` | Serve o build localmente para conferir         |
| `npx astro check` | Verifica tipos e erros nos componentes         |

## Onde editar o conteúdo

| O quê                              | Arquivo                                   |
| ---------------------------------- | ----------------------------------------- |
| Nome, bio, links, experiência, skills | `src/data/profile.ts`                  |
| Projetos                           | `src/content/projects.json`               |
| Posts do blog                      | `src/content/blog/{pt,en}/<slug>.md`      |
| Textos da interface (menus, botões)| `src/i18n/ui.ts`                          |
| Cores e fontes                     | `src/styles/global.css` (bloco `@theme`)  |

### Idiomas

- Português na raiz (`/`, `/blog`), inglês em `/en/`.
- Posts com o **mesmo nome de arquivo** nas pastas `pt/` e `en/` são tratados como tradução um do outro (o seletor de idioma leva direto para a versão traduzida).
- Posts com `draft: true` aparecem só em `npm run dev`.

## Estrutura

```
src/
├── components/       Header, Footer, PostList e seções da home
├── content/          Posts (Markdown) e projetos (JSON)
├── data/profile.ts   Dados pessoais
├── i18n/ui.ts        Traduções e helpers de rota
├── layouts/          Layout base (SEO, hreflang, tema claro/escuro)
├── lib/content.ts    Consultas às coleções
├── pages/            Rotas finas por idioma
└── views/            Páginas compartilhadas entre idiomas
```

## Deploy na VPS

O build é 100% estático, então a VPS só precisa de um servidor web (Nginx, Caddy…) servindo a pasta `dist/`. Ele convive com outros projetos na mesma máquina.

1. **DNS**: aponte `ojoaobr.dev` e `www.ojoaobr.dev` (registros A/AAAA) para o IP da VPS.
2. **Na VPS**, crie a pasta e configure o Nginx:
   ```sh
   sudo mkdir -p /var/www/ojoaobr.dev && sudo chown $USER /var/www/ojoaobr.dev
   sudo cp nginx.conf /etc/nginx/sites-available/ojoaobr.dev   # veja deploy/nginx.conf
   sudo ln -s /etc/nginx/sites-available/ojoaobr.dev /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d ojoaobr.dev -d www.ojoaobr.dev      # HTTPS
   ```
3. **Da sua máquina**, publique:
   ```sh
   DEPLOY_HOST=usuario@ip-da-vps ./deploy/deploy.sh
   ```
