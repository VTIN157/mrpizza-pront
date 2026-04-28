# MR.PIZZA

Site de delivery gerado pela plataforma **SiteCreatorFly**.

## Como rodar

```bash
npm install
npm run dev
```

## Como publicar

1. `npm run build`
2. Faça upload da pasta `dist/` em qualquer hospedagem estática (Vercel, Netlify, Cloudflare Pages, etc.).
3. Conecte seu domínio próprio.

## Como editar

- **Cardápio:** `src/data/menuData.ts`
- **Combos:** `src/data/comboData.ts`
- **Informações:** `src/data/restaurant.ts`
- **Logo:** substitua `src/assets/logo.png` (se aplicável) ou edite a URL em `restaurant.ts`
- **Cores:** ajuste `--site-primary` e `--site-secondary` em `src/index.css`
- **WhatsApp:** edite `whatsapp_number` em `restaurant.ts` (formato 55 + DDD + número)
