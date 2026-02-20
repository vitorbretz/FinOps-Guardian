# FinOps Guardian (Frontend)

Dashboard web para visualização de custos AWS com layout SaaS, KPIs e gráfico diário.

## Stack

- Vite
- React + TypeScript
- TailwindCSS
- Recharts

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```text
src/
 ├── components/
 │    ├── layout/
 │    ├── charts/
 │    └── ui/
 ├── pages/
 │    └── Dashboard.tsx
 ├── types/
 │    └── dashboard.ts
 ├── mock/
 │    └── data.ts
 ├── services/
 │    └── api.ts
 ├── hooks/
 │    └── useDashboard.ts
 ├── App.tsx
 └── main.tsx
```

## Integração de API

Por padrão, o frontend usa dados mockados.

Para conectar ao backend, defina a variável:

```bash
VITE_API_BASE_URL=https://sua-api.execute-api.us-east-1.amazonaws.com/prod
```

O frontend espera o endpoint `GET /dashboard` retornando o formato de `DashboardData`.

## Deploy no S3 (site estático)

Este projeto está pronto para S3 estático e usa `HashRouter` para evitar erro de rota ao atualizar a página.

1. Gere o build:

```bash
npm run build
```

2. Faça upload para o bucket:

```bash
aws s3 sync dist/ s3://SEU-BUCKET --delete
```

3. Configure no bucket (Static website hosting):
- Index document: `index.html`
- Error document: `index.html`

4. Se usar API, configure antes da build:

```bash
VITE_API_BASE_URL=https://sua-api.execute-api.us-east-1.amazonaws.com/prod npm run build
```
