# Natal com Jesus 3D — Edição Tricotada

Landing page da STL BOX em HTML semântico, CSS e JavaScript, sem dependências de produção.

## Desenvolvimento e revisão

Use Node.js 22+ e Python 3. Execute `npm run dev` e abra http://127.0.0.1:3000.

- `npm run lint` verifica a sintaxe dos módulos JavaScript.
- `npm test` gera a página e verifica checkout, parâmetros de campanha, Pixel desativado, assets e SEO.
- `npm run build` gera o site estático em `dist/`.

A página é montada a partir de `src/index.html`. Preço, checkout, contagem de arquivos, marca e domínio ficam em `scripts/product.mjs`. Os assets e módulos do navegador ficam em `public/`.

## Imagens e dados reais

A capa promocional veio da oferta oficial da STL BOX no checkout Cakto. As imagens da galeria são representações dos modelos confirmadas pelo proprietário. A demonstração do relevo usa um detalhe dessa galeria. Renders pareados da mesma geometria são necessários para um comparador antes/depois. Uma prévia 3D exigiria uma malha simplificada com autorização de publicação.

A área técnica em `scripts/technical.mjs` aceita sessões de fatiamento verificadas. Registre modelo, captura real, dimensões, impressora, material, altura de camada, perfil, estimativa de tempo e filamento, suportes e quantidade por mesa. Sem sessões validadas, a página mostra as instruções de fatiamento.

## Checkout e rastreamento

Os CTAs usam o link Cakto centralizado e encaminham `utm_*`, `fbclid` e `src` recebidos na URL, preservando parâmetros já definidos no checkout. A página não armazena os parâmetros em cookies ou armazenamento local. O código do Meta Pixel e seus eventos de marketing ficam inativos enquanto o ID estiver vazio ou o consentimento não for sinalizado. Para habilitar, coloque o ID real na meta tag `meta-pixel-id` e conecte a plataforma de consentimento ao evento `stl:marketing-consent` na janela após a autorização. A integração dispara `PageView` e `ViewContent` uma vez por página e `InitiateCheckout` ao acionar um CTA, com a seção em `cta_section`. Registre `Purchase` na integração que confirma a compra.

## Vercel e indexação

A configuração `vercel.json` define o build, a saída `dist/` e o cache dos assets em `/images/`. A integração Git da Vercel gera um Preview para branches de revisão. Valide-o antes de aprovar o merge na branch de produção. Builds com `VERCEL_ENV=preview` ou `development` recebem `noindex, nofollow` no HTML.

Após a publicação, confira se a URL canônica e a imagem social respondem no domínio principal. Verifique a propriedade de prefixo `https://stlbox.vercel.app/` no Google Search Console e envie `https://stlbox.vercel.app/sitemap.xml`. A verificação depende do acesso à propriedade.

Antes da publicação, confirme o catálogo com o manifesto dos 48 STL, as licenças de cada modelo, o canal oficial de suporte, os dados do vendedor e os documentos oficiais de termos, privacidade e reembolso.

O banner de topo do checkout e as instruções de instalação estão em [review/v3/CAKTO.md](review/v3/CAKTO.md).
