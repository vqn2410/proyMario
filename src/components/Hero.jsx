import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            {/* Fondo con superposición oscura (overlay) */}
            <div className="hero__background">
                <img src="/hero-bg.png" alt="Mushroom Kingdom Background" />
                <div className="hero__overlay"></div>
            </div>

            <div className="hero__container">
                {/* Contenido principal animado */}
                <motion.div
                    className="hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Badge / Etiqueta que aparece con zoom in */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="hero__badge"
                    >
                        New Adventure Awaits
                    </motion.div>

                    <h1 className="hero__title">
                        IT'S-A ME, <span className="text-highlight">MARIO!</span>
                    </h1>

                    <p className="hero__description">
                        Jump into a world of wonder and excitement. Join Mario and friends on their biggest journey yet to save the Mushroom Kingdom from Bowser's clutches.
                    </p>

                    {/* Botones de acción */}
                    <div className="hero__actions">
                        <button className="btn btn--primary">
                            Start Adventure <ArrowRight size={20} />
                        </button>
                        <button className="btn btn--secondary">
                            <Play size={20} fill="currentColor" /> Watch Trailer
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Indicador de Scroll animado */}
            <motion.div
                className="hero__scroll-indicator"
                animate={{ y: [0, 10, 0] }} // Animación de rebote infinito
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="mouse"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
