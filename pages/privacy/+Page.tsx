import SiteLayout from "../../components/SiteLayout";

export { Page };

function Page() {
  return (
    <SiteLayout>
      <section className="legal-page container section-space">
        <h1>Privacy policy</h1>
        <p>Aegis Authenticator does not collect any data from your device.</p>
        <ul>
          <li>Camera access is only used for scanning QR codes.</li>
        </ul>
        <p>
          If you believe this policy has been violated, please{" "}
          <a href="https://github.com/beemdevelopment/Aegis/issues/new">
            let us know
          </a>
          .
        </p>
      </section>
    </SiteLayout>
  );
}
