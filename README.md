# Natal com Jesus 3D | Edição Tricotada

Página de vendas em HTML, CSS e JavaScript. As interações dispensam dependências de produção.

## Desenvolvimento

Use Node.js 22 ou superior. Com Python 3 instalado, rode `npm run dev` e abra http://localhost:3000.

- `npm test` testa as UTMs, os destinos de compra, o Pixel desativado e a existência das imagens.
- `npm run build` gera `dist/`, que pode ser servido por qualquer servidor estático HTTP.

## Vercel

Importe este repositório na Vercel. O arquivo `vercel.json` já define o build e a pasta de saída. Após definir o domínio público, preencha a URL canônica e as propriedades Open Graph de URL e imagem com URLs absolutas.

## Imagens

As imagens WebP em `public/images/` são ilustrações provisórias. Substitua pelos renders oficiais usando os mesmos nomes e atualize textos alternativos, legendas e dimensões no HTML conforme necessário. Mantenha o carregamento prioritário do hero e o lazy loading nas outras seções.

## Checkout e Meta Pixel

Todos os CTAs usam o checkout Cakto informado e encaminham parâmetros `utm_*` da página. O Meta Pixel fica desativado com a meta tag `meta-pixel-id` vazia. Para ativar, configure o ID real e conecte a inicialização à política de consentimento aplicável à sua operação. A página registra `PageView` e `InitiateCheckout` quando habilitado. A confirmação da compra deve ser medida no checkout.
