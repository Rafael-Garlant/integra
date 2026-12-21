/* =====================================================
   INTEGRA - CONSENTIMENTO DE COOKIES E GOOGLE ANALYTICS
===================================================== */

(function () {

    "use strict";

    /* =================================================
       01. CONFIGURAÇÕES
    ================================================= */

    const GA_ID = "G-CRRK6B9X3M";

    const CONSENT_KEY = "integra_cookie_consent";

    const CONSENT_VERSION = 1;

    const CONSENT_DURATION = 180 * 24 * 60 * 60 * 1000;

    const DISABLE_KEY = "ga-disable-" + GA_ID;

    const ALLOWED_PATHS = new Set([
        "/",
        "/teste-disc",
        "/teste-big-five",
        "/teste-pvq",
        "/teste-eneagrama",
        "/relatorio-premium"
    ]);

    let analyticsLoaded = false;

    window.integraAnalyticsConsent = false;
    window[DISABLE_KEY] = true;


    /* =================================================
       02. ARMAZENAMENTO DO CONSENTIMENTO
    ================================================= */

    function getConsent() {

        try {

            const stored = localStorage.getItem(CONSENT_KEY);

            if (!stored) {
                return null;
            }

            const consent = JSON.parse(stored);

            if (
                consent.version !== CONSENT_VERSION ||
                !Number.isFinite(consent.expiresAt) ||
                Date.now() >= consent.expiresAt ||
                !["accepted", "rejected"].includes(consent.status)
            ) {

                localStorage.removeItem(CONSENT_KEY);

                return null;
            }

            return consent.status;

        } catch (error) {

            return null;
        }
    }


    function saveConsent(status) {

        const consent = {
            version: CONSENT_VERSION,
            status: status,
            expiresAt: Date.now() + CONSENT_DURATION
        };

        try {

            localStorage.setItem(
                CONSENT_KEY,
                JSON.stringify(consent)
            );

        } catch (error) {

            // A navegação permanece disponível mesmo
            // quando o armazenamento estiver bloqueado.
        }
    }


    /* =================================================
       03. CARREGAMENTO DO GOOGLE ANALYTICS
    ================================================= */

    function enableAnalytics() {

        window.integraAnalyticsConsent = true;

        // Coleta restrita ao domínio oficial.
        if (window.location.hostname !== "integraperfil.com.br") {
            return;
        }

        // Não coletar dados nas páginas privadas.
        if (!ALLOWED_PATHS.has(window.location.pathname)) {
            return;
        }

        window[DISABLE_KEY] = false;

        if (analyticsLoaded) {

            window.gtag("consent", "update", {
                analytics_storage: "granted",
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied"
            });

            return;
        }

        analyticsLoaded = true;

        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        window.gtag("consent", "default", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        window.gtag("consent", "update", {
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        window.gtag("js", new Date());

        window.gtag("config", GA_ID, {

            send_page_view: false,

            allow_google_signals: false,

            allow_ad_personalization_signals: false,

            cookie_expires: 15552000,

            cookie_update: false,

            page_location:
                window.location.origin +
                window.location.pathname,

            page_referrer: getSafeReferrer()

        });

        window.gtag("event", "page_view", {

            page_location:
                window.location.origin +
                window.location.pathname,

            page_title: document.title,

            page_referrer: getSafeReferrer()

        });

        const script = document.createElement("script");

        script.id = "integraGoogleAnalytics";

        script.async = true;

        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" +
            encodeURIComponent(GA_ID);

        document.head.appendChild(script);
    }


    /* =================================================
       04. PROTEÇÃO DOS PARÂMETROS DE NAVEGAÇÃO
    ================================================= */

    function getSafeReferrer() {

        if (!document.referrer) {
            return "";
        }

        try {

            const referrer = new URL(document.referrer);

            if (referrer.origin === window.location.origin) {

                if (ALLOWED_PATHS.has(referrer.pathname)) {

                    return referrer.origin + referrer.pathname;
                }

                return "";
            }

            return referrer.origin + "/";

        } catch (error) {

            return "";
        }
    }


    /* =================================================
       05. REMOÇÃO DOS COOKIES ANALÍTICOS
    ================================================= */

    function removeAnalyticsCookies() {

        const cookies = document.cookie.split(";");

        const domains = [
            "",
            window.location.hostname,
            "integraperfil.com.br",
            ".integraperfil.com.br"
        ];

        cookies.forEach(function (cookie) {

            const name = cookie.split("=")[0].trim();

            if (
                name === "_ga" ||
                name.startsWith("_ga_") ||
                name === "_gid" ||
                name === "_gat" ||
                name.startsWith("_gat_")
            ) {

                domains.forEach(function (domain) {

                    let removal =
                        name +
                        "=; Max-Age=0; Path=/; SameSite=Lax";

                    if (domain) {
                        removal += "; Domain=" + domain;
                    }

                    if (window.location.protocol === "https:") {
                        removal += "; Secure";
                    }

                    document.cookie = removal;

                });
            }
        });
    }


    /* =================================================
       06. DESATIVAÇÃO DO GOOGLE ANALYTICS
    ================================================= */

    function disableAnalytics() {

        window.integraAnalyticsConsent = false;

        window[DISABLE_KEY] = true;

        if (typeof window.gtag === "function") {

            window.gtag("consent", "update", {
                analytics_storage: "denied",
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied"
            });
        }

        removeAnalyticsCookies();
    }


    /* =================================================
       07. EXIBIÇÃO DO BANNER
    ================================================= */

    function showBanner() {

        const banner = document.getElementById(
            "integraCookieBanner"
        );

        if (banner) {
            banner.hidden = false;
        }
    }


    function hideBanner() {

        const banner = document.getElementById(
            "integraCookieBanner"
        );

        if (banner) {
            banner.hidden = true;
        }
    }


    /* =================================================
       08. ACEITAÇÃO E RECUSA
    ================================================= */

    function acceptConsent() {

        saveConsent("accepted");

        enableAnalytics();

        hideBanner();
    }


    function rejectConsent() {

        const wasLoaded = analyticsLoaded;

        saveConsent("rejected");

        disableAnalytics();

        hideBanner();

        // Encerra a execução da biblioteca já carregada.
        if (wasLoaded) {
            window.location.reload();
        }
    }


    /* =================================================
       09. ALTERAÇÃO DAS PREFERÊNCIAS
    ================================================= */

    window.integraOpenCookiePreferences = function () {

        showBanner();

        const rejectButton = document.getElementById(
            "integraCookieReject"
        );

        if (rejectButton) {
            rejectButton.focus();
        }
    };


    /* =================================================
       10. INICIALIZAÇÃO
    ================================================= */

    function initialize() {

        const acceptButton = document.getElementById(
            "integraCookieAccept"
        );

        const rejectButton = document.getElementById(
            "integraCookieReject"
        );

        if (acceptButton) {

            acceptButton.addEventListener(
                "click",
                acceptConsent
            );
        }

        if (rejectButton) {

            rejectButton.addEventListener(
                "click",
                rejectConsent
            );
        }

        const consent = getConsent();

        if (consent === "accepted") {

            enableAnalytics();

            hideBanner();

        } else if (consent === "rejected") {

            disableAnalytics();

            hideBanner();

        } else {

            disableAnalytics();

            showBanner();
        }
    }


    /* =================================================
       11. SINCRONIZAÇÃO ENTRE ABAS
    ================================================= */

    window.addEventListener("storage", function (event) {

        if (event.key !== CONSENT_KEY && event.key !== null) {
            return;
        }

        const consent = getConsent();

        if (consent === "accepted") {

            enableAnalytics();

            hideBanner();

        } else {

            const wasLoaded = analyticsLoaded;

            disableAnalytics();

            if (wasLoaded) {

                window.location.reload();

                return;
            }

            if (consent === "rejected") {
                hideBanner();
            } else {
                showBanner();
            }
        }
    });


    /* =================================================
       12. CARREGAMENTO DO DOCUMENTO
    ================================================= */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );

    } else {

        initialize();
    }

})();