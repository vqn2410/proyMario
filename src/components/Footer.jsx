import React from 'react';
import './Footer.css';
import { Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer" id="footer">
            <div className="footer__container">
                <div className="footer__content">
                    <div className="footer__brand">
                        <h2>SUPER MARIO</h2>
                        <p>© 2025 Nintendo. Mario game trademarks and copyrights are properties of Nintendo.</p>
                    </div>

                    <div className="footer__socials">
                        <a href="#" className="social-link"><Twitter size={24} /></a>
                        <a href="#" className="social-link"><Facebook size={24} /></a>
                        <a href="#" className="social-link"><Instagram size={24} /></a>
                        <a href="#" className="social-link"><Youtube size={24} /></a>
                    </div>
                </div>

                <div className="footer__links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Support</a>
                    <a href="#">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
