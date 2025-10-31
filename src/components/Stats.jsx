import React, { useEffect, useState } from 'react';
import { motion, useInView, useSpring, animate } from 'framer-motion';
import { useMotionValue, useTransform } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

function AnimatedNumber({ value, isPercent = false }) {
    const [hasAnimated, setHasAnimated] = useState(false);
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    useEffect(() => {
        if (isInView && !hasAnimated) {
            setHasAnimated(true);
            animate(count, value, {
                duration: 2,
                ease: 'easeOut',
            });
        }
    }, [isInView, hasAnimated, count, value]);

    return (
        <span ref={ref}>
            <motion.span>{rounded}</motion.span>
            {!isPercent && '+'}
            {isPercent && '%'}
        </span>
    );
}

const statsData = [
    { value: 3000, label: "Homes Transformed", isPercent: false },
    { value: 98, label: "Customer Satisfaction", isPercent: true },
    { value: 150, label: "Curated Products", isPercent: false },
    { value: 12, label: "Years of Craftsmanship", isPercent: false },
];

const Stats = () => {
    return (
        <AnimatedSection className="w-full">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center text-center space-y-12 md:space-y-0">

                    {statsData.map((stat) => (
                        <div key={stat.label} className="flex-1">
                            <h2 className="font-serif text-4xl md:text-5xl  font-medium text-dark-charcoal">
                                <AnimatedNumber value={stat.value} isPercent={stat.isPercent} />
                            </h2>
                            <p className="font-sans text-xs uppercase tracking-widest text-dark-charcoal/70 mt-2">
                                {stat.label}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </AnimatedSection>
    );
};

export default Stats;