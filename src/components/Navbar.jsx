import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion'; // Para animaciones fluidas
import { Menu, X } from 'lucide-react'; // Iconos para el menú móvil
import './Navbar.css';

const Navbar = () => {
    // Estado para controlar si el menú móvil está abierto o cerrado
    const [isOpen, setIsOpen] = useState(false);

    // Estado para detectar si el usuario ha hecho scroll hacia abajo
    const [scrolled, setScrolled] = useState(false);

    // Efecto para escuchar el evento de scroll
    useEffect(() => {
        const handleScroll = () => {
            // Si el scroll vertical es mayor a 50px, cambiamos el estado
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        // Añadir el event listener al montar el componente
        window.addEventListener('scroll', handleScroll);

        // Limpiar el event listener al desmontar para evitar fugas de memoria
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Enlaces de navegación
    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Characters', href: '#characters' },
        { name: 'World', href: '#features' },
        { name: 'Community', href: '#footer' },
    ];

    return (
        <motion.nav
            // Animación inicial: aparece desde arriba (y: -100) a su posición original (y: 0)
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            // Clases dinámicas: añade 'navbar--scrolled' si se ha hecho scroll
            className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        >
            <div className="navbar__container">
                {/* Logotipo */}
                <a href="#" className="navbar__logo">
                    SUPER <span>MARIO</span>
                </a>

                {/* Menú de Escritorio (oculto en móviles) */}
                <div className="navbar__links">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="navbar__link">
                            {link.name}
                        </a>
                    ))}
                    <button className="navbar__btn">Play Now</button>
                </div>

                {/* Botón de Menú para Móviles (Hamburger) */}
                <div className="navbar__mobile-toggle">
                    <button onClick={() => setIsOpen(!isOpen)}>
                        {/* Muestra icono X si está abierto, Menu si está cerrado */}
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Menú Desplegable Móvil */}
            {isOpen && (
                <motion.div
                    // Animación de apertura del menú móvil
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="navbar__mobile-menu"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="navbar__mobile-link"
                            onClick={() => setIsOpen(false)} // Cierra el menú al hacer clic
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="navbar__mobile-btn-action">Play Now</button>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
