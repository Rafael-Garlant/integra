# Integra

Site oficial: https://integraperfil.com.br. `copia-do-site\` guarda as páginas públicas como vieram do site no ar. `moldes-flask\` guarda os moldes do Flask como vieram, sem mudança. Na raiz, `index.html` e `teste_*.html` só levam para a página certa de `copia-do-site`, para quem abre o Pages. `404.html` (raiz) é a página de endereço não encontrado: o Pages a mostra em qualquer caminho que não existe, por isso os caminhos dela começam em `/integra/`; no Flask, virar molde do `errorhandler(404)` com `/static/` e as rotas.

## Regras
1. Manter os textos das páginas.
2. Manter a identidade visual (cores, logo, fontes).
3. Não alterar o que ajuda na busca do Google: `<title>`, meta description, tags Open Graph e Twitter, canonical, dados estruturados (JSON-LD), cabeçalhos (h1, h2...), textos alternativos de imagem, URLs, `sitemap.xml` e `robots.txt`. A nota de SEO está em torno de 98% e deve continuar assim.
4. Ao terminar cada pedido, fazer commit e enviar para o GitHub (ramo `dev`), para conferir no Pages: https://rafael-garlant.github.io/integra/
5. A reestruturação visual é feita no HTML estático de `copia-do-site\`. Lá os caminhos são relativos (`../static/`, `teste-disc.html`) para abrir no Pages; ao levar para o Flask, voltar para `/static/` e `/teste-disc`. Rotas que pedem login (`/disc`, `/bigfive`, `/pvq`, `/eneagrama`, `/anamnese`, `/suporte`, `/login/google`) apontam para `entrar.html` na cópia, como o site faz com quem não está logado; no Flask, voltar para a rota.
6. Cada página é um arquivo só: HTML, CSS (`<style>`) e JS (`<script>`) dentro do próprio HTML. Nada de `.css` ou `.js` novo em arquivo separado.
