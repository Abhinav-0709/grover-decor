import React, { useLayoutEffect, useRef } from 'react'; 
import gsap from 'gsap';
const processImg = "https://images.unsplash.com/photo-1574068468668-a05a11f871da?q=80&w=1887&auto=format&fit=crop";

const processSteps = [
    {
        number: "01",
        title: "Flow Mapping",
        description: "We map your daily routines to create a layout that flows intuitively with your life."
    },
    {
        number: "02",
        title: "Balance in Function",
        description: "Every piece is chosen for both its aesthetic appeal and its practical purpose."
    },
    {
        number: "03",
        title: "Crafted Materials",
        description: "We source sustainable and high-quality materials that feel as good as they look."
    },
    {
        number: "04",
        title: "Design for Stillness",
        description: "Our final touch is about creating a sense of calm and stillness in your space."
    },
];

const DesignProcess = () => {
    const sectionRef = useRef(null);
    const textItemsRef = useRef([]); 

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(sectionRef.current, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                }
            });

            textItemsRef.current.forEach((item) => {
                gsap.from(item, {
                    opacity: 0,
                    y: 30,
                    duration: 0.6,
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                        toggleActions: "play none none none",
                    }
                });
            });

        }, sectionRef);

        return () => ctx.revert(); 
    }, []);


    return (
        <section id="services" className="w-full py-20 md:py-32">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">

                    <div className="flex flex-col gap-16">
                        {processSteps.map((step) => (
                            <div key={step.number}>
                                <p className="font-sans text-xs uppercase tracking-widest text-dark-charcoal/70 mb-4">
                                    ({step.number})
                                </p>
                                <h3 className="font-serif text-4xl md:text-5xl font-medium text-dark-charcoal mb-4">
                                    {step.title}
                                </h3>
                                <p className="font-sans text-base text-dark-charcoal/80 max-w-lg">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="w-full h-[400px] md:h-[700px] md:sticky md:top-24">
                        <img
                            src={processImg}
                            alt="Calm bedroom design"
                            className="w-full h-full object-cover rounded-2xl shadow-lg"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default DesignProcess;