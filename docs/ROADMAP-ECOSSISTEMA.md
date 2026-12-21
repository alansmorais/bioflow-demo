# BIO FLOW® — Guia do Ecossistema Digital (Site + Comunidade)

Este projeto implementa a **Fase 1 completa (Site Institucional)** integrada ao **Protótipo Navegável da Comunidade Flow** dentro do mesmo domínio, seguindo fielmente o Manual Resumido de Identidade da Marca da **BIO FLOW® — Reabilitação e Saúde Integrativa** (Dra. Marli Paulino • CRBM 59763).

---

## 1. Como rodar e publicar sem custos extras

- **Rodar localmente:**
  ```bash
  npm install
  npm run dev
  ```
- **Gerar versão de produção (estática):**
  ```bash
  npm run build
  ```
- **Hospedagem 100% gratuita (pasta `dist/`):** pode ser publicada em poucos minutos em qualquer provedor estático gratuito (GitHub Pages, Cloudflare Pages, Netlify ou Vercel) sem precisar configurar banco de dados nesta fase.

---

## 2. Onde plugar os materiais oficiais da Dra. Marli quando chegarem

1. **Logo Oficial (SVG/PNG):**
   - Substitua o SVG em `src/components/BioFlowLogo.tsx` (e `public/favicon.svg`).
   - Alterando este único componente, o cabeçalho, rodapé e toda a plataforma são atualizados automaticamente.
2. **Fotos Reais da Clínica e Retrato da Dra. Marli:**
   - Substitua as imagens em `public/images/`:
     - `hero-sanctuary.jpg` → foto principal do ambiente da clínica em São Sebastião
     - `botanical-ritual.jpg` → detalhe orgânico / atmosfera das terapias
     - `community-gathering.jpg` → encontro presencial / acolhimento de pacientes
   - Para o retrato da Dra. Marli, adicione `public/images/dra-marli.jpg` e troque o bloco `.bf-portrait-placeholder` em `src/pages/HomePage.tsx`.
3. **WhatsApp Oficial e Horários:**
   - Atualize `whatsappNumber` e `hours` em `src/data/brand.ts`.

---

## 3. Como evoluir para a Fase 2 e Fase 3 (Comunidade Real)

Toda a lógica de dados da Comunidade Flow já está isolada em `src/data/community.ts` e na camada de persistência em `src/pages/CommunityPage.tsx` (atualmente usando `localStorage` para demonstração imediata).

Para ativar contas reais de usuárias sem reescrever o design:
- **Fase 2 (Login + Dados Compartilhados):** conectar o serviço gratuito que você já utilizar (ex.: Firebase Auth/Firestore, Supabase ou Cloudflare D1) nos 4 pontos de estado da Comunidade:
  1. Perfis/níveis (`visitante`, `membro`, `paciente`)
  2. Progresso das Trilhas de Consciência
  3. Postagens e respostas dos Círculos de Escuta
  4. Inscrições da Agenda e registros privados do Diário “O Corpo Fala”
- **Fase 3 (Recorrência & Clínica Integrada):** integrar link de assinatura (Pix/cartão) para liberar automaticamente o perfil `Membro Flow`, e convite direto da clínica para ativar o perfil `Paciente Bio Flow`.
