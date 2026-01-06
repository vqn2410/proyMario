import React from 'react';
import { motion } from 'framer-motion';
import './Characters.css';

// Datos de los personajes. Idealmente esto vendría de una API o CMS.
const characters = [
    {
        id: 1,
        name: 'Mario',
        role: 'The Hero',
        description: "It's-a me, Mario! Ready to save the day with a jump and a smile.",
        image: '/mario.png',
        color: 'var(--color-mario-red)', // Color temático
        bgStart: '#ffcccc', // Inicio del gradiente
        bgEnd: '#fff0f0'    // Fin del gradiente
    },
    {
        id: 2,
        name: 'Luigi',
        role: 'The Loyal Brother',
        description: "Mario's younger, taller, and greener twin brother. Always there to help!",
        image: '/luigi.png',
        color: 'var(--color-mario-green)',
        bgStart: '#ccffcc',
        bgEnd: '#f0fff0'
    },
    {
        id: 3,
        name: 'Peach',
        role: 'The Princess',
        description: "The ruler of the Mushroom Kingdom. Kind, smart, and adventurous.",
        image: '/peach.png',
        color: '#E91E63', // Pink
        bgStart: '#ffccdd',
        bgEnd: '#fff0f5'
    }
];

// Variantes de animación para las tarjetas (Stagger effect)
const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2, // Retraso escalonado basado en el índice
            duration: 0.5,
            type: "spring",
            stiffness: 100
        }
    })
};

const Characters = () => {
    return (
        <section className="characters" id="characters">
            <div className="characters__container">
                <div className="section-header">
                    <h2 className="section-title">Meet the <span style={{ color: 'var(--color-mario-red)' }}>Team</span></h2>
                    <p className="section-subtitle">Your favorite heroes are back for a new adventure.</p>
                </div>

                {/* Grid de personajes */}
                <div className="characters__grid">
                    {characters.map((char, i) => (
                        <motion.div
                            key={char.id}
                            className="character-card"
                            custom={i} // Pasamos el índice para la animación escalonada
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }} // Se anima cuando entra en pantalla
                            variants={cardVariants}
                            whileHover={{ y: -10 }} // Efecto de elevación al pasar el mouse
                            style={{
                                '--card-color': char.color,
                                background: `linear-gradient(135deg, ${char.bgStart} 0%, ${char.bgEnd} 100%)`
                            }}
                        >
                            <div className="character-card__img-wrapper">
                                <img src={char.image} alt={char.name} className="character-card__img" />
                            </div>
                            <div className="character-card__content">
                                <span className="character-card__role" style={{ color: char.color }}>{char.role}</span>
                                <h3 className="character-card__name">{char.name}</h3>
                                <p className="character-card__description">{char.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Characters;
