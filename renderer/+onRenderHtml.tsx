// https://vike.dev/onRenderHtml
export { onRenderHtml };

import ReactDOMServer from "react-dom/server";
import { PageShell } from "./PageShell";
import { escapeInject, dangerouslySkipEscape } from "vike/server";
import Icon from "../assets/icon.png";
import type { OnRenderHtmlAsync } from "vike/types";

const onRenderHtml: OnRenderHtmlAsync = async (
  pageContext,
): ReturnType<OnRenderHtmlAsync> => {
  const { Page, pageProps } = pageContext;
  // This onRenderHtml() hook only supports SSR, see https://vike.dev/render-modes for how to modify
  // onRenderHtml() to support SPA
  if (!Page)
    throw new Error("My render() hook expects pageContext.Page to be defined");
  const pageHtml = ReactDOMServer.renderToString(
    <PageShell pageContext={pageContext}>
      <Page {...pageProps} />
    </PageShell>,
  );

  const origin = "https://getaegis.app";
  const pathname = pageContext.urlPathname.replace(/\/+$/, "") || "/";
  // Vike uses true for 404 pages and false for other error pages.
  const isError = typeof pageContext.is404 === "boolean";
  const isHome = pathname === "/" && !isError;
  const isPrivacy = pathname === "/privacy" && !isError;
  const title = isError
    ? `${pageContext.is404 ? "Page not found" : "Something went wrong"} | Aegis Authenticator`
    : isPrivacy
      ? "Privacy Policy | Aegis Authenticator"
      : isHome
        ? "Aegis Authenticator | Free & Open-Source 2FA for Android"
        : "About | Aegis Authenticator";
  const description = isError
    ? "Return to Aegis Authenticator, the free and open-source two-factor authentication app for Android."
    : isPrivacy
      ? "Aegis Authenticator does not collect any data from your device. Read our privacy policy and learn how the app uses camera access."
      : "Protect your accounts with Aegis, a free and open-source 2FA app for Android. Encrypted vault, biometric unlock, and backups. No ads or account required.";
  const canonicalUrl = `${origin}${pathname}`;
  const canonicalTags = isError
    ? ""
    : escapeInject`
      <link rel="canonical" href="${canonicalUrl}" />
      <meta property="og:url" content="${canonicalUrl}" />`;
  const structuredData = isHome
    ? escapeInject`
      <script type="application/ld+json">${dangerouslySkipEscape(
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Aegis Authenticator",
          url: `${origin}/`,
          description,
          image: `${origin}/social-preview.png`,
          operatingSystem: "Android",
          applicationCategory: "SecurityApplication",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          license:
            "https://github.com/beemdevelopment/Aegis/blob/master/LICENSE",
          installUrl:
            "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis",
          downloadUrl: "https://github.com/beemdevelopment/Aegis/releases",
          author: {
            "@type": "Organization",
            name: "Beem Development",
            url: "https://github.com/beemdevelopment",
          },
          creator: [
            {
              "@type": "Person",
              name: "Alex Bakker",
              url: "https://github.com/alexbakker",
            },
            {
              "@type": "Person",
              name: "Michael Schattgen",
              url: "https://schattgen.nl",
            },
          ],
        }).replace(/</g, "\\u003c"),
      )}</script>`
    : "";

  // See https://vike.dev/head
  const documentHtml = escapeInject`<!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="theme-color" content="#fafbfd" />
      <link rel="icon" type="image/png" href="${Icon}" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="stylesheet" href="https://rsms.me/inter/inter.css">
      <title>${title}</title>
      <meta name="description" content="${description}" />
      <meta name="robots" content="${isHome || isPrivacy ? "index, follow" : "noindex, follow"}" />
      ${canonicalTags}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Aegis Authenticator" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content="${title}" />
      <meta property="og:description" content="${description}" />
      <meta property="og:image" content="${origin}/social-preview.png" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Aegis Authenticator. Your security. Under your control. Free, open-source 2FA for Android." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="${title}" />
      <meta name="twitter:description" content="${description}" />
      <meta name="twitter:image" content="${origin}/social-preview.png" />
      <meta name="twitter:image:alt" content="Aegis Authenticator. Your security. Under your control. Free, open-source 2FA for Android." />
      <meta name="application-name" content="Aegis Authenticator" />
      <meta name="author" content="Beem Development" />
      <link rel="author" href="https://github.com/beemdevelopment" />
      ${structuredData}
    </head>
    <body>
      <div id="react-root">${dangerouslySkipEscape(pageHtml)}</div>
    </body>`;

  return {
    documentHtml,
    pageContext: {
      // We can add some `pageContext` here, which is useful if we want to do page redirection https://vike.dev/page-redirection
    },
  };
};
