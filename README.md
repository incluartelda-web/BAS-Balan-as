# BAS — Balança Acessoria e Serviços, LDA

Website comercial e institucional da **BAS — Balança Acessoria e Serviços, LDA** (Maputo, Moçambique), pronto para publicação no GitHub e hospedagem na **Hostinger** (tanto como aplicação ligada ao GitHub como site HTML estático).

> Este projeto funciona 100% no navegador (não necessita de base de dados nem de chaves de API para funcionar na Hostinger).

---

## Como hospedar na Hostinger (Recomendado: Domínio Gratuito / Amostra)

### Opção 1 — Importar direto do GitHub na Hostinger (Web App / Node.js)

1. Crie um repositório no **GitHub** e envie todos os ficheiros deste projeto.
2. No painel **hPanel da Hostinger**, vá a **Websites → Adicionar Website → Web App (Node.js / Static)** ou conecte o seu repositório GitHub.
3. Escolha o **domínio temporário gratuito** da Hostinger (ex.: `*.hostingersite.com`) para a amostra.
4. Configure os parâmetros de build:
   - **Framework:** `Vite`
   - **Comando de Build (Build Command):** `npm run build`
   - **Pasta de Publicação (Output Directory):** `dist`
   - **Versão do Node:** `20` (ou `18+`)
5. Clique em **Deploy / Implementar**.

---

### Opção 2 — Hospedar como HTML estático na Hostinger (`public_html`)

Se o seu plano Hostinger for de hospedagem tradicional (HTML/PHP sem build automático de Node.js):

1. No seu computador (com Node.js 18+ instalado), corra no terminal:
   ```bash
   npm install
   npm run build
   ```
2. Será gerada a pasta **`dist/`**, que já contém:
   - `index.html`
   - `.htaccess` (pré-configurado para Apache/LiteSpeed da Hostinger)
   - `favicon.svg`
   - `assets/` (CSS, JS e todas as imagens das balanças)
3. No **hPanel da Hostinger**, abra o **Gestor de Ficheiros** (`File Manager`) → entre em **`public_html/`** (ou na pasta do seu domínio temporário).
4. Carregue **todo o conteúdo que está dentro da pasta `dist/`** (incluindo o ficheiro `.htaccess`) para dentro de `public_html/`.
5. O site fica imediatamente online no domínio gratuito da Hostinger.

---

## Desenvolvimento Local

```bash
npm install
npm run dev
```

O website abre em `http://localhost:3000`.
