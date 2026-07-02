# Psicologia & Carreira — Site Institucional

Site institucional desenvolvido em **React + React Router DOM + SCSS**, (https://meropevedanapsicologa.com.br)
(apenas como referência de estilo — nenhum código, texto, imagem ou ícone
daquele site foi copiado).

O conteúdo institucional (serviços, biografia, missão) foi escrito
originalmente para este projeto, tendo como referência factual o site
[psicoecarreira.com.br](https://psicoecarreira.com.br).

## Stack

- **React 19** + **Vite**
- **React Router DOM v6** (rotas client-side)
- **SCSS** (variáveis, mixins, BEM)
- **react-helmet-async** (SEO básico por página)
- **AOS** (reforço de animações de scroll)
- IntersectionObserver nativo via hooks próprios (`useScrollReveal`,
  `useCountUp`) para a maior parte das animações de entrada

## Como rodar o projeto

```bash
npm install      # instala as dependências
npm run dev       # ambiente de desenvolvimento (http://localhost:5173)
```

## Estrutura de pastas

```
src/
├── components/      # componentes reutilizáveis, organizados por seção
│   ├── Header/ Footer/ Hero/ About/ Services/ Differentials/
│   ├── HowItWorks/ Testimonials/ Gallery/ Videos/ Blog/ FAQ/ CTA/ Contact/
│   └── UI/           # componentes genéricos (Button, Icon, SectionHeading...)
├── pages/             # páginas roteadas (Home, Blog, BlogPost, Service, 404)
├── data/              # conteúdo do site em arquivos .js (fácil de editar)
├── hooks/             # hooks customizados (scroll reveal, contador, etc.)
├── routes/            # configuração de rotas e scroll restoration
├── styles/            # design tokens, mixins e reset global (SCSS)
├── utils/             # funções utilitárias compartilhadas
└── assets/            # ícones/imagens versionados com o código-fonte

public/
└── images/            # imagens estáticas servidas diretamente (placeholders)
```

## Onde editar o conteúdo

Praticamente todo o texto do site pode ser alterado **sem tocar em nenhum
componente**, editando os arquivos dentro de `src/data/`:

| Arquivo | Conteúdo |
|---|---|
| `siteContent.js` | Nome, bio, missão, valores, contato, redes sociais |
| `services.js` | Cards da seção Serviços |
| `differentials.js` | Cards da seção Diferenciais |
| `process.js` | Etapas da timeline "Como funciona" |
| `testimonials.js` | Depoimentos do carrossel |
| `gallery.js` | Itens da galeria (fotos, categorias) |
| `videos.js` | Vídeos do YouTube incorporados |
| `blog.js` | Posts do blog |
| `faq.js` | Perguntas frequentes |

## Imagens

As imagens em `public/images/` são **placeholders gerados
programaticamente** (gradientes na paleta da marca), já que fotos reais não
podem ser copiadas de sites de terceiros. Para usar fotos reais, basta
substituir os arquivos mantendo os mesmos nomes, ou atualizar os caminhos em
`src/data/`.

O script `generate_placeholders.py` (na raiz do projeto) documenta como esses
placeholders foram gerados, caso seja necessário recriar algum.

## Formulário de contato

O formulário em `src/components/Contact/ContactForm.jsx` já possui validação
e gerenciamento de estado de envio (carregando/sucesso/erro), mas **não está
conectado a um backend real**. Para receber as mensagens por e-mail, integre
um serviço como Formspree ou EmailJS — o ponto exato de integração está
comentado dentro da função `handleSubmit`.

## Acessibilidade e performance

- Navegação 100% acessível via teclado, com foco visível
- Atributos ARIA em accordion, modal (lightbox) e formulário
- Imagens com `loading="lazy"` e `decoding="async"`
- Vídeos do YouTube carregados sob demanda (facade pattern)
- Respeita `prefers-reduced-motion` em todas as animações
