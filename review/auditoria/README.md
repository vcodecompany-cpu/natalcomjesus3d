# Auditoria final · STL BOX

## Diagnóstico e correções

A versão publicada em `ee754d8` já entregava o conteúdo em HTML estático, com fontes de sistema, módulos JavaScript nativos e zero dependências npm de produção. A auditoria encontrou LCP mobile acima da meta, imagens da galeria servidas na resolução de ampliação, sobreposição redundante no hero, metadados sociais antigos e a URL `/index.html` respondendo 200 separadamente. A copy comercial também entrava em conflito com a licença ainda não confirmada no FAQ.

O hero conserva a headline, o enquadramento e a imagem originais. O fundo é sólido e o selo sobreposto foi retirado. Em 1440 px, a imagem passou de 563 × 376 para 588 × 392 px (+9% de área), com a copy e o CTA preservados na primeira dobra desktop. A garantia, o preço e os 48 STL permanecem como antes. As menções à venda foram ajustadas até que exista autorização documentada. O cabeçalho desktop usa sticky e o mobile mantém a identificação compacta. As cores dos CTAs foram centralizadas, com os verdes contrastantes da oferta e do FAQ mantidos.

O lightbox restaura o foco quando necessário sem puxar a página de volta à galeria. A barra mobile se recolhe durante o modal, no FAQ e junto ao rodapé. As dez áreas de conteúdo foram preservadas.

| Capturas Chromium | Antes | Depois |
| --- | --- | --- |
| Mobile, 390 × 844, hero completo | [JPG](antes-390.jpg) | [JPG](depois-390.jpg) |
| Desktop, 1440 × 900, primeira dobra | [JPG](antes-1440.jpg) | [JPG](depois-1440.jpg) |

## Métricas de laboratório

Mediana de três medições por versão e perfil. Lighthouse 13.6.0, Chromium 156.0.8078.79, Linux, builds estáticos via servidor HTTP local, cache frio e limitação simulada. Perfil mobile padrão, 412 × 823, DPR 1,75, RTT de 150 ms, cerca de 1,64 Mbps e CPU 4×. Perfil desktop padrão do Lighthouse. O elemento LCP identificado nos dois perfis foi a imagem do hero.

| Métrica | Mobile antes | Mobile depois | Desktop antes | Desktop depois |
| --- | ---: | ---: | ---: | ---: |
| Performance | 89 | 99 | 100 | 100 |
| Acessibilidade | 100 | 100 | 100 | 100 |
| Boas práticas | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| LCP | 3,83 s | 2,25 s | 0,74 s | 0,50 s |
| CLS | 0 | 0 | 0 | 0 |
| TBT | 20 ms | 1 ms | 0 ms | 0 ms |
| Bytes transferidos | 1.030.439 | 723.748 | 1.030.439 | 499.573 |

| Imagens | Antes | Depois |
| --- | ---: | ---: |
| Hero selecionado pelo Lighthouse mobile | 136 KB WebP / 768 px | 53 KB AVIF / 672 px |
| Hero AVIF responsivo | — | 33–184 KB |
| Prévia de cada card da galeria | 107–186 KB | 35–108 KB nas miniaturas |
| Imagem para compartilhamento em 1200 × 630 | 154 KB | 208 KB |

Os WebPs originais permanecem disponíveis para fallback, ampliação e detalhe. A imagem social usa o hero sem recorte e é destinada ao compartilhamento. O HTML mantém a imagem LCP prioritária, dimensões explícitas e lazy loading para imagens abaixo do hero. INP de campo e Core Web Vitals de usuários reais não foram medidos.

## SEO, checkout e segurança

- Produção original respondeu HTTP 200 para página, robots.txt e sitemap, sem redirecionamento. HSTS já estava ativo. O novo build confirma canonical oficial, pt-BR, UTF-8, H1 único, title e descrição solicitados, Open Graph e Twitter Card com URLs absolutas e metadados no HTML inicial.
- O build de produção declara indexação e sitemap canônico. Builds de Preview e desenvolvimento usam noindex sem bloquear assets. A configuração Vercel encaminha `/index.html` para `/` e adiciona nosniff e referrer policy. Cabeçalhos e redirect novos devem ser confirmados no domínio oficial após a promoção.
- JSON-LD Product e Offer parseado nos testes. Inclui capa oficial, STL BOX, URL canônica, preço 29.90 BRL e disponibilidade compatível com o checkout ativo. A exibição nas plataformas de compartilhamento e resultados enriquecidos depende dos respectivos serviços.
- Os cinco CTAs conservam a URL Cakto. O checkout respondeu HTTP 200 e exibiu o produto e R$ 29,90. Teste interceptado confirmou navegação com UTMs, fbclid e src, sem compra. Parâmetros preexistentes no checkout prevalecem.
- Com Pixel simulado e consentimento, o botão do FAQ registrou um único InitiateCheckout por clique. O ID real está vazio no projeto. Purchase, Conversions API e integração do painel Cakto não foram confirmados.
- A âncora de garantia e a política de privacidade do checkout foram verificadas. Faltam termos de uso, política de privacidade da STL BOX, política detalhada de reembolso, canal de suporte, identificação legal do vendedor e licença comercial documentada.

## Validação de layout e pendências

Playwright com Chromium nas 16 dimensões solicitadas e em 667 × 375 e 844 × 390. Confirmados hero, CTA desktop acima da dobra, cabeçalho, ausência de overflow horizontal, indicadores da galeria, lightbox e Escape, FAQ por teclado, recolhimento da barra mobile, rodapé e destinos dos CTAs. As referências locais e âncoras foram conferidas no build. Build, lint e seis testes passaram tanto para produção quanto para Preview. O projeto não possui comando de type checking ou dependências npm de produção.

Firefox falhou ao abrir o perfil de teste e WebKit não iniciou por falta de bibliotecas do sistema. Safari iOS e navegadores internos de Instagram e Facebook não foram testados em dispositivo real. Antes de investir em tráfego, confirmar configuração de consentimento, Pixel e atribuição com o checkout, revisar em aparelhos reais e fornecer os documentos institucionais e de licença.
