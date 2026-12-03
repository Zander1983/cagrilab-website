
"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

export default function CookieConsent() {
  const [consent, setConsent] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setConsent(localStorage.getItem("analytics-consent"));
    setLoaded(true);
  }, []);

  function updateConsent(value: string) {
    localStorage.setItem("analytics-consent", value);
    setConsent(value);
    window.location.reload();
  }

  if (!loaded) return null;

  return (
    <>
      {consent === "accepted" && (
        <GoogleAnalytics gaId="G-BDS16E5BDF" />
      )}

      {consent === null && (
        <div className="cookie-banner">
          <div>
            <strong>Website cookies</strong>
            <p>
            We use optional analytics cookies to understand
            how visitors use the CAgriLab website.
            You can accept or reject these cookies.{" "}
            <a href="/privacy">Privacy and Cookie Notice</a>.
            </p>
          </div>

          <div className="cookie-actions">
            <button onClick={() => updateConsent("rejected")}>
              Reject
            </button>
            <button onClick={() => updateConsent("accepted")}>
              Accept
            </button>
          </div>
        </div>
      )}

      {consent !== null && (
        <button
          className="cookie-settings"
            onClick={() => {
            localStorage.removeItem("analytics-consent");

            document.cookie.split(";").forEach((cookie) => {
                const name = cookie.split("=")[0].trim();

                if (name === "_ga" || name.startsWith("_ga_")) {
                ["", "cagrilab.eu", ".cagrilab.eu", window.location.hostname]
                    .forEach((domain) => {
                    document.cookie =
                        `${name}=; Max-Age=0; path=/` +
                        (domain ? `; domain=${domain}` : "");
                    });
                }
            });

            window.location.reload();
            }}

        >
          Cookie settings
        </button>
      )}
    </>
  );
}
