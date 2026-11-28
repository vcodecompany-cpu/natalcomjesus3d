# Validação técnica final · STL BOX

## Escopo e correções

A referência é a produção `a778285`. Esta revisão parte de `115ffda` e incorpora os ajustes de limpeza e área segura superior já preparados em Preview. A página usa HTML estático produzido por Node.js, CSS e módulos JavaScript nativos, fontes do sistema e zero dependências npm de produção. O modelo comercial, as dez áreas da página, seis perguntas do FAQ, as imagens aprovadas e os cinco destinos de checkout foram preservados.

O domínio já estava centralizado e os metadados e formatos de imagem principais estavam adequados. Nesta rodada, o title passou a **Arquivos STL de Natal Tricotado | STL BOX**. A imagem do hero mantém AVIF prioritário, dimensões 3:2 e fallback WebP. O caminho compatível com navegadores sem AVIF deixa de oferecer o arquivo original de 811 KB como candidato e passa a servir até 248 KB com srcset, ou 136 KB sem srcset. O original continua no repositório. A galeria calcula a posição do contêiner uma vez por atualização e altera o estado acessível apenas quando o indicador muda. A barra mobile pula as leituras de layout em desktop e quando o lightbox está aberto.

## Domínio e SEO

- `https://stlbox.shop/`, `robots.txt`, `sitemap.xml`, imagem social e checkout responderam HTTP 200. A validação TLS do cliente passou.
- Os aliases `www` e o legado da Vercel retornaram 308 preservando o caminho de uma imagem e os parâmetros de campanha. `/index.html` também retornou 308 preservando UTM. DNS e regras existentes foram preservados.
- Canonical, sitemap, robots.txt, Open Graph, Twitter Card e JSON-LD apontam para o domínio oficial. Produção é indexável. Preview usa `noindex, nofollow`. O build tem um H1, pt-BR, UTF-8 e conteúdo inicial estático. O title novo está no build e depende da promoção para aparecer em produção.
- Product e Offer foram parseados e conferidos com a capa oficial, o preço 29.90 BRL e o checkout. A imagem social existente tem 1200 × 630. O favicon WebP existente e o theme-color foram reaproveitados. Os textos alternativos informativos foram verificados.
- A CDN serviu HTML e CSS com Brotli, cache HIT e revalidação. As imagens têm cache de um dia e revalidação em segundo plano. A primeira resposta do HTML teve TTFB de 389 ms em uma observação HTTPS, a partir deste ambiente. Nenhuma nova política de cache foi aplicada.

## Performance

Lighthouse 13.6.0, Chromium 156, builds de produção estáticos locais, cache frio e limitação simulada. Medianas de três execuções por versão e perfil. Para mobile, a última série foi executada sem outros testes de navegador em paralelo, após uma rodada com TBT atípico.

| Métrica | Mobile anterior | Mobile revisão | Desktop anterior | Desktop revisão |
| --- | ---: | ---: | ---: | ---: |
| Performance | 99 | 98 | 100 | 100 |
| Acessibilidade / boas práticas / SEO | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 |
| LCP | 2,25 s | 2,33 s | 0,48 s | 0,49 s |
| CLS | 0 | 0 | 0 | 0 |
| TBT | 17 ms | 0 ms | 0 ms | 0 ms |
| Bytes transferidos | 723.712 | 723.105 | 499.537 | 498.930 |
| Requisições | 15 | 15 | 15 | 15 |

O elemento LCP foi a imagem do hero. O Lighthouse mobile continuou selecionando o AVIF de 53 KB. As variantes AVIF vão de 33 a 184 KB, as miniaturas WebP da galeria de 35 a 108 KB e a capa de 36 a 91 KB. A folha CSS local é bloqueante, tem 23,7 KB sem compressão, e os quatro módulos JavaScript somam 8,7 KB sem compressão. Não há downloads de fontes. A pequena variação de LCP entre séries não demonstra ganho nem regressão de campo. INP e Core Web Vitals reais não foram medidos.

## Validação e pendências

- Build, lint e seis testes passaram em produção local e Preview. Foram conferidos 32 caminhos de recursos no site oficial e 31 na revisão, além das três âncoras locais. O checkout e a política de privacidade Cakto responderam 200.
- Playwright com Chromium passou nas 16 dimensões solicitadas e em 667 × 375 e 844 × 390. Foram testados hero, CTA desktop acima da dobra, cabeçalho sticky, carrossel e indicadores, lightbox com Escape, FAQ por teclado, barra mobile, rodapé, overflow e os cinco CTAs. O fallback WebP foi simulado nos perfis iPhone 13 e Pixel 7.
- A navegação com dados de campanha e um único InitiateCheckout por clique no FAQ foi verificada com Pixel e checkout interceptados. A configuração real do Pixel continua vazia. Purchase e consentimento em produção dependem da integração real.
- A validação ficou restrita ao Chromium. Firefox e WebKit apresentaram bloqueios de perfil ou bibliotecas na auditoria anterior deste ambiente. Safari iOS e os navegadores internos do Instagram e Facebook requerem teste em aparelhos reais.
