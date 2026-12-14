# Jessica Rosa | Fisioterapia e Pilates em casa

Site de [fisiojessicarosa.com.br](https://fisiojessicarosa.com.br), feito com Vite, React e Tailwind.

## Editar o conteúdo

Quase todo o texto fica em `constants.tsx` (serviços, bairros atendidos, contato e CREFITO).
Títulos e descrições de cada página para o Google ficam em `lib/seo.ts`.

## Rodar no computador

```
npm install
npm run dev
```

## Publicar

Cada push na branch `main` publica o site sozinho pelo GitHub Actions (`.github/workflows/deploy.yml`),
que gera os arquivos e envia para a branch `gh-pages`.

O build (`npm run build`) gera um HTML completo para cada página (`/`, `/sobre/`, `/servicos/`, `/contato/`),
além de `sitemap.xml`, `robots.txt` e `404.html`. Assim o Google lê o conteúdo sem depender de JavaScript.
Páginas novas precisam entrar em `types.ts`, `App.tsx` e `lib/seo.ts`.
