
import Footer from "@/app/components/Footer";

export default function Privacy() {
  return (
    <main>
      <section
        className="container"
        style={{
          padding: "60px 20px",
          maxWidth: "800px",
          lineHeight: 1.8,
        }}
      >
        <a href="/">← Back to homepage</a>

        <h1>Privacy and Cookie Notice</h1>

        <h2>Website analytics</h2>

        <p>
          The CAgriLab website uses Google Analytics
          to understand how visitors use the website,
          including pages visited, approximate geographic
          location, device type and referral sources.
          This helps us evaluate project dissemination
          and improve the website.
        </p>

        <h2>Analytics cookies</h2>

        <p>
          Google Analytics is only enabled when you
          accept optional analytics cookies. You can
          reject these cookies without affecting your
          ability to use the website.
        </p>

        <p>
          You can change or withdraw your consent at
          any time using the Cookie settings button.
        </p>

        <h2>Vercel Analytics</h2>

        <p>
          We also use Vercel Web Analytics to collect
          website usage statistics without relying on
          analytics cookies.
        </p>

        <h2>Further information</h2>

        <p>
          For information about how Google processes data,
          see{" "}
          <a href="https://policies.google.com/privacy">
            Google's Privacy Policy
          </a>.
        </p>

        <p>
          For information about Vercel's data processing,
          see{" "}
          <a href="https://vercel.com/legal/privacy-policy">
            Vercel's Privacy Policy
          </a>.
        </p>
      </section>

      <Footer />
    </main>
  );
}
