# Guincho Ribeirão 24HRS

Site de apresentação focado em contatos por WhatsApp e telefone para a Guincho
Ribeirão 24HRS, com atendimento de guincho e reboque em Ribeirão Preto - SP.

## Como personalizar

As informações de contato e atendimento ficam em `src/data/content.js`, no bloco
`businessInfo`:

| Campo | O que alterar |
| --- | --- |
| `name` | Nome da empresa exibido no site |
| `city` | Cidade usada nas frases curtas |
| `cityState` | Cidade e estado |
| `phoneDisplay` | Telefone exibido nos botões |
| `whatsappNumber` | DDI + DDD + número, somente dígitos |
| `areasServed` | Regiões de atendimento |

Os serviços, benefícios e imagens da galeria também podem ser atualizados em
`src/data/content.js`. O favicon de guincho e as prévias Open Graph ficam em
`public/favicon.svg` e `index.html`. A logo usada na navegação e no rodapé fica
em `public/images/logo-guincho-ribeirao.png`.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```

