# Integra

Site oficial: https://integraperfil.com.br. `copia-do-site\` guarda as páginas públicas como vieram do site no ar.

## Regras
1. Manter os textos das páginas.
2. Manter a identidade visual (cores, logo, fontes).
3. Não alterar o que ajuda na busca do Google: `<title>`, meta description, tags Open Graph e Twitter, canonical, dados estruturados (JSON-LD), cabeçalhos (h1, h2...), textos alternativos de imagem, URLs, `sitemap.xml` e `robots.txt`. A nota de SEO está em torno de 98% e deve continuar assim.
4. Ao terminar cada pedido, fazer commit e enviar para o GitHub (ramo `dev`), para conferir no Pages: https://rafael-garlant.github.io/integra/
5. A reestruturação visual é feita no HTML estático de `copia-do-site\`. Lá os caminhos são relativos (`../static/`, `teste-disc.html`) para abrir no Pages; ao levar para o Flask, voltar para `/static/` e `/teste-disc`.
6. Cada página é um arquivo só: HTML, CSS (`<style>`) e JS (`<script>`) dentro do próprio HTML. Nada de `.css` ou `.js` novo em arquivo separado.
