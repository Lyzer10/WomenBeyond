/* eslint-disable @next/next/no-html-link-for-pages */
export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/assets/wbl-logo.png" alt="Women Beyond Limits" />
      <h1>This page does not exist</h1>
      <p lang="sw">Ukurasa huu haupo</p>
      <a className="btn btn-navy" href="/">
        Home / Mwanzo
      </a>
    </main>
  );
}