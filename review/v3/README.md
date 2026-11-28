# Revisão da landing page V3

## Capturas da página inteira

| Largura | V2 | V3 |
| --- | --- | --- |
| 390 px | [Captura](v2-390-full.jpg) | [Captura](v3-390-full.jpg) |
| 430 px | [Captura](v2-430-full.jpg) | [Captura](v3-430-full.jpg) |
| 768 px | [Captura](v2-768-full.jpg) | [Captura](v3-768-full.jpg) |
| 1440 px | [Captura](v2-1440-full.jpg) | [Captura](v3-1440-full.jpg) |

O conteúdo principal tem cerca de 47% menos palavras que a V2. A nova sequência apresenta preço e CTA na primeira dobra, coloca a galeria em seguida e usa uma capa ampliada na oferta. As capturas foram produzidas com builds estáticos de ambas as versões.

## Verificação

- Build, checagem de sintaxe e seis testes Node aprovados, incluindo canonical e JSON-LD.
- Playwright com Chromium aprovado em 320, 360, 375, 390, 393, 414, 430, 480, 768, 820, 1024, 1280, 1440 e 1920 px. CTA principal integralmente visível também em 320, 360 e 390 × 568 px. Teste de paisagem em 667 × 375.
- Validados os cinco CTAs, propagação de UTMs e fbclid, expansão e filtros, zoom, navegação por teclado e toque simulado, Escape, retorno de foco, FAQ e visibilidade da barra móvel. Nenhum overflow horizontal ou erro de console nos cenários testados.
- Lighthouse 13.6.0 em modo mobile no build de produção local. Performance 98, acessibilidade 100, boas práticas 100 e SEO 100. LCP de 2,4 s, CLS de 0 e TBT de 0 ms. INP de campo requer tráfego real.
- A execução do WebKit foi bloqueada por bibliotecas ausentes no ambiente. Safari em iPhone e navegadores internos de Instagram e Facebook precisam ser conferidos nos aplicativos.

## Assets e checkout

O detalhe de textura vem de uma representação confirmada da coleção. Um comparador precisaria de renders pareados da mesma geometria. Uma prévia 3D exigiria uma malha simplificada autorizada. Arte com personagens isolados ampliaria as opções de composição.

A Cakto continua com o banner original. O novo arquivo e o passo a passo estão em [CAKTO.md](CAKTO.md).
