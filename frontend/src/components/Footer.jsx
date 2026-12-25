import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-box">
          <h2 className="logo">NexaSlot</h2>
          <p>
            NexaSlot is a smart appointment booking platform that helps
            businesses manage customers, appointments and schedules with ease.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Pricing</a></li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Company</h3>

          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Contact</h3>

          <p>Email : support@nexaslot.com</p>
          <p>Phone : +91 9876543210</p>
          <p>Address : Pune, Maharashtra, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 NexaSlot. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;