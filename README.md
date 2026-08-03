# Nohar Steak House — Site (Next.js 15)

Site institucional do **Nohar Steak House** (Tatuapé, São Paulo) em Next.js 15 (App Router) + TypeScript.

## Rodar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000

## Build de produção
```bash
npm run build
npm start
```

## Publicar (Vercel — recomendado)
1. Suba este projeto para um repositório no GitHub.
2. Em https://vercel.com → **Add New Project** → importe o repositório.
3. Framework: **Next.js** (detectado automaticamente). Clique em **Deploy**.
4. Para usar o domínio `noharbar.com.br`: Project → **Settings → Domains** → adicione o domínio e ajuste o DNS conforme instruído.

## Rotas
| Página | URL |
|---|---|
| Home | `/` |
| Sobre | `/#sobre` |
| Menu | `/cardapio` |
| Reservas | `/realizar-reserva` |
| Mesa Love | `/love_in_nohar` |
| Eventos | `/seu-evento` |
| Tour Virtual | `/tour-virtual` |
| Contato | `/contato` |

## Estrutura
- `src/app/` — rotas (App Router) e `globals.css` (design system).
- `src/components/` — `Header`, `Footer`, `Cardapio` (renderiza o menu), `SiteScripts` (WhatsApp, animações), `PageHtml`.
- `src/data/menu.ts` — **cardápio tipado**: edite nomes, descrições, preços, tags e fotos aqui.
- `public/menu/` — fotos dos pratos e bebidas. `public/logo.png` — logo.

## Como editar o cardápio
Abra `src/data/menu.ts` e altere os campos do item (`name`, `desc`, `price`, `tag`, `img`, ...). Para trocar uma foto, substitua o arquivo em `public/menu/` mantendo o mesmo nome, ou aponte `img` para um novo arquivo.

## Ajustes pendentes
- **WhatsApp:** o número está como placeholder `5511970000000`. Troque em `src/components/Header.tsx`, `Footer.tsx`, `SiteScripts.tsx` e `layout.tsx` (ou centralize numa variável).
- **Tour Virtual / Mapa:** o embed usa o endereço; para o tour 360° real, troque a URL do `<iframe>` pelo link do seu Street View/VR360.
- **Fotos da home e das páginas internas:** hoje são placeholders elegantes; basta adicionar imagens reais.
