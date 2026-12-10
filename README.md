# Trama · Landing page

Landing page institucional da Trama (automação, dados e desenvolvimento). Site estático: HTML, CSS e JavaScript puros, sem build.

## Como rodar

Abra `index.html` no navegador ou sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8080
```

## Estrutura

```
index.html        marcação e conteúdo (o texto aprovado está em copy.md)
styles.css        tokens, componentes e responsivo
script.js         menu mobile, revelação ao rolar, progresso e etapas
assets/img/       logos otimizados, favicon, imagem de compartilhamento e ícone do WhatsApp
logo/             arquivos originais dos logos em alta resolução (fonte, não usados no site)
copy.md           texto aprovado da página
```

## Identidade visual: "Contraste bold"

A página segue o design system das publicações da Trama no Instagram.

- **Cores:** Ink `#0B0B0C`, Paper `#FFFFFF`, laranja `#FF5B1F` (destaque), cinza `#8A8A8E` e cinza escuro `#46464B` para texto secundário. Os tokens estão no topo do `styles.css`.
- **Seções alternadas:** preto e branco, uma após a outra. Cada seção usa a classe `theme-preto` ou `theme-branco`, que define `--surface`, `--text` e `--text-2`. Para inverter uma seção, troque a classe.
- **Tipografia:** Montserrat Black em maiúsculas para títulos, Inter para texto.
- **Marca-texto laranja:** a tag `<mark>`, no máximo uma por seção, sempre com texto Ink por cima. O laranja nunca vira fundo.
- **Assinatura de circuito:** linha com nós derivada do logo. O nó laranja funciona como progresso: avança no cabeçalho conforme a rolagem e nas etapas de "Como funciona".
- **Formas:** cantos retos, sem sombras, gradientes ou efeitos.

## Como editar

- **Textos:** direto no `index.html`, mantendo a mesma estrutura das seções. Atualize também o `copy.md`.
- **Clientes do carrossel:** lista `.marquee-track` na seção "Empresas que já confiaram na Trama". A segunda metade da lista (com `aria-hidden`) é a cópia que faz o loop; ao incluir um cliente, repita o item nas duas metades.
- **Contato:** e-mail e WhatsApp aparecem no CTA final, no rodapé e no botão flutuante.
- **Imagem de compartilhamento:** `assets/img/og-trama.png` (1200 x 630). Para o link ficar completo em redes sociais, troque o valor de `og:image` no `index.html` por uma URL absoluta quando o domínio estiver definido.

## Acessibilidade e desempenho

- Link "Pular para o conteúdo", foco visível em laranja, navegação por teclado e `aria-expanded` no menu.
- `prefers-reduced-motion` desliga animações, o carrossel de clientes vira lista e os diagramas aparecem prontos.
- Contraste mínimo AA em todos os pares de cor.
- Logos servidos em 720 px de largura (cerca de 20 KB) em vez dos originais de 23 mil pixels.
- Fontes carregadas do Google Fonts com `display=swap`.
