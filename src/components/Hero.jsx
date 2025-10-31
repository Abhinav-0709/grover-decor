
import React from 'react';
import { motion } from 'framer-motion';

const heroImageUrl = "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1740&auto=format&fit=crop";

const Hero = () => {
    return (
        <div id="home" className="h-[80vh] md:h-[80vh] w-full flex justify-center items-center mb-20">
            <div
                className="absolute h-[80vh] md:h-[80vh] w-[90vw] bg-cover bg-center rounded-2xl brightness-[0.7]"
                style={{ backgroundImage: `url(${heroImageUrl})` }}
            />

            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">
                <motion.h1
                    className="font-serif text-5xl md:text-8xl font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                >
                    Spirit <span className="italic">of </span> Simplicity
                </motion.h1>

                <motion.p
                    className="font-sans text-base md:text-lg max-w-lg mt-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                >
                    Simplicity brings peace to your everyday life.
                    Discover balance through mindful design.
                </motion.p>
            </div>
        </div>
    );
};

export default Hero;