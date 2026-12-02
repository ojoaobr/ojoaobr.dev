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

O build é 100% estático. Na VPS, um container Caddy (`deploy/docker-compose.yml`) serve os arquivos
apenas em `127.0.0.1`, e o **Cloudflare Tunnel** publica o site com HTTPS. Nenhuma porta é aberta
no firewall.

```
GitHub Actions ──rsync/SSH──▶ VPS: /srv/ojoaobr.dev/www ◀── Caddy (127.0.0.1:8081) ◀── Cloudflare Tunnel ◀── ojoaobr.dev
```

### Deploy automático

O workflow `.github/workflows/deploy.yml` roda `astro check` e o build em todo pull request.
A cada push na `main` (inclusive merges), ele envia o `dist/` para a VPS e confere se o site responde.
Os deploys entram em fila e nunca rodam em paralelo. Também é possível disparar manualmente em
**Actions → Build e deploy → Run workflow**.

A chave SSH usada pelo Actions é restrita ao `rrsync` em modo somente escrita: ela só consegue
gravar na pasta do site, sem shell e sem ler arquivos.

**Secrets necessários** (Settings → Secrets and variables → Actions):

| Nome | Valor |
|---|---|
| `VPS_HOST` | IP ou host da VPS |
| `VPS_USER` | usuário dono da pasta do site |
| `VPS_SSH_KEY` | chave **privada** usada só pelo Actions |
| `VPS_KNOWN_HOSTS` | saída de `ssh-keyscan -t ed25519 <host>` |

### Configuração da VPS (uma vez)

1. Usuário dedicado, sem acesso ao Docker, dono apenas da pasta do site:
   ```sh
   sudo adduser --system --group --home /home/site-deploy --shell /bin/sh site-deploy
   sudo install -d -m 755 /srv/ojoaobr.dev
   sudo install -d -m 755 -o site-deploy -g site-deploy /srv/ojoaobr.dev/www
   ```
2. Servidor web: copie `deploy/Caddyfile` e `deploy/docker-compose.yml` para `/srv/ojoaobr.dev/`
   e rode `docker compose up -d` nessa pasta.
3. Chave do Actions (`ssh-keygen -t ed25519 -N "" -f actions_deploy`). A pública vai em
   `/home/site-deploy/.ssh/authorized_keys` com o comando forçado:
   ```
   command="/usr/bin/rrsync -wo /srv/ojoaobr.dev/www",restrict ssh-ed25519 AAAA... github-actions
   ```
   A privada vai no secret `VPS_SSH_KEY`; depois apague o arquivo local.
4. Túnel: em `/etc/cloudflared/config.yml`, antes da regra final `http_status:404`:
   ```yaml
   - hostname: ojoaobr.dev
     service: http://127.0.0.1:8081
   - hostname: www.ojoaobr.dev
     service: http://127.0.0.1:8081
   ```
   Valide com `cloudflared tunnel ingress validate` e reinicie com `systemctl restart cloudflared`.
5. DNS no Cloudflare: registros `CNAME` de `@` e `www` para `<ID-do-túnel>.cfargotunnel.com`,
   com proxy ativado. O `www` é redirecionado para o domínio principal pelo Caddy.

### Deploy manual

Com acesso SSH próprio à VPS (não a chave do Actions):

```sh
DEPLOY_HOST=usuario@host ./deploy/deploy.sh
```
