// Movimento do Integra: tela de carregamento, entrada na rolagem e reforços visuais.
// Só acrescenta classes e enfeites aria-hidden: nenhum texto da página muda.
(function () {
    var doc = document.documentElement;
    var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- Tela de carregamento ----------
    var loader = document.querySelector(".im-loader");
    var inicio = Date.now();
    function tirarLoader() {
        if (!loader || loader.classList.contains("im-saiu")) return;
        // Tempo mínimo para a animação não piscar em conexão rápida.
        var espera = Math.max(0, 450 - (Date.now() - inicio));
        setTimeout(function () {
            loader.classList.add("im-saiu");
            setTimeout(function () { loader.remove(); }, 600);
        }, reduzido ? 0 : espera);
    }
    if (document.readyState === "complete") tirarLoader();
    else window.addEventListener("load", tirarLoader);
    setTimeout(tirarLoader, 4000); // imagem lenta não segura a página

    // ---------- Barra de leitura e cabeçalho ----------
    var barra = document.createElement("div");
    barra.className = "im-progresso";
    barra.setAttribute("aria-hidden", "true");
    document.body.appendChild(barra);
    var cabecalho = document.querySelector("header.sticky-top");
    var agendado = false;
    function aoRolar() {
        agendado = false;
        var total = doc.scrollHeight - window.innerHeight;
        barra.style.transform = "scaleX(" + (total > 0 ? window.scrollY / total : 0) + ")";
        if (cabecalho) cabecalho.classList.toggle("im-rolou", window.scrollY > 10);
    }
    window.addEventListener("scroll", function () {
        if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); }
    }, { passive: true });
    aoRolar();

    // ---------- Dimensões dos métodos: ficha com a inicial ----------
    document.querySelectorAll(".method-card ul, main article ul").forEach(function (lista) {
        var itens = lista.querySelectorAll(":scope > li");
        if (itens.length < 3) return;
        var todos = Array.prototype.every.call(itens, function (li) {
            var forte = li.querySelector(":scope > strong");
            return forte && li.textContent.trim().indexOf(forte.textContent.trim()) === 0;
        });
        if (!todos) return;
        lista.classList.add("im-dimensoes");
        // A ficha usa a cor do ícone do método (DISC, Big Five, PVQ, Eneagrama).
        var icone = lista.closest(".method-card") && lista.closest(".method-card").querySelector(".method-icon");
        if (icone) lista.style.setProperty("--im-cor", getComputedStyle(icone).color);
        itens.forEach(function (li) {
            var nome = li.querySelector(":scope > strong").textContent.trim();
            var selo = document.createElement("span");
            selo.className = "im-inicial";
            selo.setAttribute("aria-hidden", "true");
            selo.textContent = nome.charAt(0).toUpperCase();
            var corpo = document.createElement("span");
            while (li.firstChild) corpo.appendChild(li.firstChild);
            li.appendChild(selo);
            li.appendChild(corpo);
        });
    });

    // ---------- Como funciona: linha entre os passos ----------
    document.querySelectorAll(".row").forEach(function (linha) {
        if (linha.querySelectorAll(":scope > * > .step-card").length >= 3) linha.classList.add("im-trilha");
    });

    // ---------- Entrada na rolagem ----------
    if (reduzido || !("IntersectionObserver" in window)) return;
    var seletor = [
        ".section-header", ".hero-content", ".hero-visual", ".trust-item",
        ".feature-card", ".method-card", ".context-card", ".step-card", ".plan-card",
        ".accordion-item", "main section h2", "main section .lead", "main article",
        ".im-trilha"
    ].join(",");
    var vistos = new Set();
    document.querySelectorAll(seletor).forEach(function (el) {
        // Não anima dentro de algo que já anima.
        if (el.parentElement && el.parentElement.closest(".im-revela")) return;
        if (el.classList.contains("im-trilha")) { vistos.add(el); return; }
        el.classList.add("im-revela");
        vistos.add(el);
    });
    // Irmãos aparecem em sequência.
    document.querySelectorAll(".row").forEach(function (linha) {
        var i = 0;
        linha.querySelectorAll(":scope > * > .im-revela").forEach(function (el) {
            el.style.setProperty("--im-atraso", Math.min(i++ * 90, 450) + "ms");
        });
    });
    var observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add("im-visivel");
            observador.unobserve(e.target);
        });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 }); // 0: bloco muito alto nunca chegaria a 8% visível
    vistos.forEach(function (el) { observador.observe(el); });
})();
