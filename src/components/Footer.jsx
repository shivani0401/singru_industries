
import {
    MapPin,
    Phone,
    Mail,
    MessageCircle,
} from "lucide-react";

import logo from "../assets/logo.png";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <div className="footer-brand-header">
                        <img
                            src={logo}
                            alt="Singru Industries LLP"
                            className="footer-logo"
                        />

                        <div>
                            <h2>SINGRU</h2>
                            <p>INDUSTRIES LLP</p>
                        </div>
                    </div>

                    <span>
                        Bringing natural goodness and traditional flavours
                        closer to you.
                    </span>
                </div>


                <div className="footer-contact">
                    <h3>Get in Touch</h3>

                    <div className="footer-contact-item">
                        <MapPin size={19} />
                        <p>Nagpur, Maharashtra, India</p>
                    </div>

                    <div className="footer-contact-item">
                        <Phone size={19} />
                        <a href="tel:+919423122292">+91 94231 22292</a>
                        <a href="tel:+919923751863">+91 99237 51863</a>
                    </div>

                    <div className="footer-contact-item">
                        <Mail size={19} />
                        <a href="mailto:info@singruindustries.com">
                            info@singruindustries.com
                        </a>
                    </div>
                </div>

                <a
                    href="https://wa.me/919423122292?text=Hello%20Singru%20Industries%20LLP!%20I%27d%20like%20to%20know%20more%20about%20your%20products."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-whatsapp-button"
                >
                    <MessageCircle size={18} />
                    Let's Chat on WhatsApp ↗
                </a>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Singru Industries LLP.
                    All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
