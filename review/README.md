# Revisão da landing page V2

| Primeira dobra | V1 | V2 |
| --- | --- | --- |
| Mobile, 390 × 844 | [Captura](v1-mobile.jpg) | [Captura](v2-mobile.jpg) |
| Desktop, 1440 × 960 | [Captura](v1-desktop.jpg) | [Captura](v2-desktop.jpg) |

A V1 foi renderizada a partir da branch `main`. O HTML gerado nessa branch era idêntico ao servido pelo domínio de produção durante a auditoria. Na captura mobile da V2, a capa aparece entre a headline e a subheadline, com o CTA e as informações de confiança logo abaixo. No desktop, a V2 posiciona a capa junto do texto e acrescenta atalhos no cabeçalho.

## Validação automatizada

- Build de produção, verificação de sintaxe JavaScript e seis testes Node aprovados.
- Playwright com Chromium em 320, 360, 375, 390, 393, 414, 430, 480, 768, 820, 1024, 1280, 1440 e 1920 px. Teste adicional em paisagem a 667 × 375.
- Sem overflow horizontal ou erros de console nos fluxos testados. A barra inferior entrou após o CTA principal sair pelo topo e foi ocultada ao chegar ao rodapé.
- Filtro da galeria, troca de imagens por teclado e toque simulado, fechamento por Escape, retorno de foco, ampliação de comparação e FAQ aprovados.
- Os cinco CTAs conservaram a URL oficial e encaminharam as UTMs e o `fbclid`. O checkout retornou HTTP 200 e exibiu o nome da oferta.
- JSON-LD inspecionado no HTML gerado. O teste cobre marca, preço, moeda, canônica e URL do checkout.

## Desempenho

Lighthouse 13.6.0 em modo mobile, com throttling simulado e build de produção servido em localhost.

| Métrica | Resultado |
| --- | ---: |
| Performance | 98/100 |
| Acessibilidade | 100/100 |
| Boas práticas | 100/100 |
| SEO | 100/100 |
| LCP | 2,3 s |
| CLS | 0 |
| TBT | 60 ms |

A medição é de laboratório. INP de campo, Safari em dispositivo e navegadores internos do Instagram e Facebook ainda precisam de validação nesses ambientes.

## Insumos para publicação

- Renders dos STL, fotos de peças impressas e manifesto dos arquivos para confirmar a representação da galeria.
- Imagens pareadas do mesmo modelo se for adicionado um comparador com sobreposição.
- Capturas de fatiamento acompanhadas do perfil completo e autorização comercial específica por modelo.
- Termos, política de privacidade, política detalhada de reembolso, contato de suporte e informações legais do vendedor.
- ID real do Pixel, configuração de consentimento e acesso ao Search Console, se essas integrações forem ativadas.
