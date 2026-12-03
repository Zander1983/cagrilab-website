export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <img
              src="/cagrilab_logo.png"
              alt="CAgriLab"
              className="footer-logo"
            />
          </div>

          <p>
            CAgriLab is funded through the ICT-AGRI-FOOD 2024 Joint Call by the
            Department of Agriculture, Food and the Marine (Ireland), the
            National Centre for Research and Development (Poland), and the
            Ministry of Agriculture and Forestry (Finland).
          </p>

          <p>
            <a href="/privacy">Privacy &amp; Cookies</a>
          </p>
        </div>
      </div>
    </footer>
  );
}