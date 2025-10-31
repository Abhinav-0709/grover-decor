import React from 'react';
import { CheckSquare, Globe, Eye } from 'react-feather';
import AnimatedSection from './AnimatedSection';

const featuresData = [
    {
        icon: <CheckSquare size={24} />,
        title: "Thoughtful Functionality",
        description: "Every piece is crafted to serve a purpose — designed for daily life, not just display."
    },
    {
        icon: <Globe size={24} />,
        title: "Sustainable Mindset",
        description: "We use responsibly sourced materials and timeless designs that minimize waste."
    },
    {
        icon: <Eye size={24} />,
        title: "Curated Aesthetic",
        description: "A refined selection of textures, tones, and silhouettes to elevate any home."
    }
];

const WhyChooseUs = () => {
    return (
        <AnimatedSection className="w-full py-20 md:py-32">
            <div className="max-w-screen-xl mx-auto px-4">

                <h2 className="font-serif text-5xl md:text-6xl font-medium text-dark-charcoal text-center mb-12 md:mb-20">
                    Why Choose Us?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {featuresData.map((feature) => (
                        <div key={feature.title} className="flex flex-col text-center items-center">
                            <div className="text-dark-charcoal mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="font-serif text-2xl font-medium text-dark-charcoal mb-3">
                                {feature.title}
                            </h3>
                            <p className="font-sans text-base text-dark-charcoal/80 max-w-xs">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </AnimatedSection>
    );
};

export default WhyChooseUs;