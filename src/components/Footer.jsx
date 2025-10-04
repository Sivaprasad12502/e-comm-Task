export const Footer = () => {
  return (
    <div
      className="about-page"
      style={{ backgroundColor: "#232F3E", marginTop: "20px", color: "gray" }}
    >
      <div
        style={{
          padding: "15px",
          textAlign: "center",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <section aria-labelledby="support">
          <span id="support">Customer Support</span>
          <p>Need help? We offer friendly, responsive support:</p>
          <ul style={{ listStyleType: "none" }}>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:support@technest.example">
                support@technest.example
              </a>
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a href="tel:+18001234567">+1 (800) 123-4567</a> (Mon–Fri, 9am–6pm
              EST)
            </li>
            <li>
              <strong>Live Chat:</strong> Available on the site (Mon–Fri,
              9am–6pm EST)
            </li>
            <li>
              <strong>Help Center:</strong> Frequently asked questions, returns,
              and warranty info.
            </li>
          </ul>
        </section>

        <section aria-labelledby="policies">
          <span id="policies">Policies & Warranty</span>
          <p>
            We offer a 1-year limited warranty on all products and a 30-day
            satisfaction guarantee. For full policy details, please review our{" "}
            <a href="/terms">Terms of Service</a> and
            <a href="/privacy" style={{ marginLeft: 6 }}>
              {" "}
              Privacy Policy
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="locations">
          <span id="locations">Our Office</span>
          <address>
            TechNest Inc.
            <br />
            123 Innovation Drive, Suite 400
            <br />
            San Francisco, CA 94107
            <br />
            United States
          </address>
        </section>

        <section aria-labelledby="socials">
          <span id="socials" style={{ fontSize: 18 }}>
            Connect With Us
          </span>
          <p>
            Follow us on:
            <a href="#" style={{ marginLeft: 8 }}>
              Twitter
            </a>{" "}
            ·
            <a href="#" style={{ marginLeft: 8 }}>
              Instagram
            </a>{" "}
            ·
            <a href="#" style={{ marginLeft: 8 }}>
              LinkedIn
            </a>
          </p>
        </section>
      </div>
      <footer
        style={{
          backgroundColor: "black",
          color: "white",
          padding: "15px",
          textAlign: "center",
        }}
      >
        <p style={{ margin: 0, fontSize: 14 }}>
          © {new Date().getFullYear()} TechNest Inc. All rights reserved.
        </p>
        <p>
          Customer Support:{" "}
          <a href="mailto:support@technest.example">support@technest.example</a>{" "}
          · Phone: <a href="tel:+18001234567">+1 (800) 123-4567</a>
        </p>
      </footer>
    </div>
  );
};
