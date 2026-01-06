import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Trophy, Gamepad2 } from 'lucide-react';
import './Features.css';

// Lista de características con sus iconos correspondientes
const features = [
    {
        icon: <Zap size={32} />, // Icono de rayo
        title: "Speed Runs",
        text: "Challenge your friends to beat the clock in new time-attack modes.",
        color: "var(--color-mario-yellow)"
    },
    {
        icon: <Shield size={32} />,
        title: "Power Ups",
        text: "Discover new power-ups that give you incredible abilities.",
        color: "var(--color-mario-green)"
    },
    {
        icon: <Trophy size={32} />,
        title: "Tournaments",
        text: "Compete in global leaderboards and win exclusive rewards.",
        color: "var(--color-mario-blue)"
    },
    {
        icon: <Gamepad2 size={32} />,
        title: "Co-op Mode",
        text: "Team up with up to 4 players for chaotic local multiplayer fun.",
        color: "var(--color-mario-red)"
    }
];

const Features = () => {
    return (
        <section className="features" id="features">
            <div className="features__container">
                <div className="section-header">
                    <h2 className="section-title">Game <span className="text-blue">Features</span></h2>
                    <p className="section-subtitle">Experience gameplay like never before.</p>
                </div>

                {/* Grid adaptable de características */}
                <div className="features__grid">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="feature-card"
                            // Animación de entrada suave
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }} // Efecto hover
                        >
                            <div className="feature-card__icon" style={{ backgroundColor: feature.color, boxShadow: `0 10px 20px -5px ${feature.color}` }}>
                                {feature.icon}
                            </div>
                            <h3 className="feature-card__title">{feature.title}</h3>
                            <p className="feature-card__text">{feature.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
