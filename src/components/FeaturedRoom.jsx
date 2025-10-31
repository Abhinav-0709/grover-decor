import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'react-feather';
import gsap from 'gsap';

const img1 = "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1740&auto=format&fit=crop";
const img2 = "https://images.pexels.com/photos/775219/pexels-photo-775219.jpeg";
const img3 = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1738&auto=format&fit=crop";

const slides = [
    {
        number: "01",
        tagline: "THE HEART OF YOUR HOME",
        title: "Your living room is more than just a space...",
        description: "Nestura, we design furniture and layouts that blend warmth, style, and function to create your perfect gathering spot.",
        image: img1,
    },
    {
        number: "02",
        tagline: "A SPACE TO UNWIND",
        title: "Crafting bedrooms that are personal sanctuaries.",
        description: "From serene color palettes to tactile materials, we design for rest, comfort, and quiet moments.",
        image: img2,
    },
    {
        number: "03",
        tagline: "GATHER & CONNECT",
        title: "The dining room, a place for connection.",
        description: "We create dining spaces that invite conversation and make every meal a shared experience.",
        image: img3,
    },
];


const FeaturedRoom = () => {
    const sectionRef = useRef(null);
    const horizontalTrackRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            gsap.matchMedia().add("(min-width: 768px)", () => {
                const horizontalTrack = horizontalTrackRef.current;
                const trackScrollWidth = horizontalTrack.scrollWidth - window.innerWidth;

                gsap.to(horizontalTrack, {
                    x: -trackScrollWidth,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: () => `+=${trackScrollWidth}`,
                        scrub: true,
                        pin: true,
                        invalidateOnRefresh: true,
                    },
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (

        <section id="gallery" ref={sectionRef} className="w-full relative md:h-screen md:overflow-hidden">

            <div
                ref={horizontalTrackRef}
                className="relative w-full md:w-max flex flex-col md:flex-row"
            >
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className="w-full h-auto md:h-screen md:w-screen flex items-center px-4 md:px-10 py-20 md:py-0"
                    >
                        <div className="max-w-screen-xl mx-auto px-4">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">


                                <div className="flex flex-col">
                                    <p className="font-sans text-xs uppercase tracking-widest text-dark-charcoal/70 mb-4">
                                        ({slide.number}) {slide.tagline}
                                    </p>
                                    <h2 className="font-serif text-5xl md:text-6xl font-medium text-dark-charcoal mb-6"> {/* Updated text size */}
                                        {slide.title}
                                    </h2>
                                    <p className="font-sans text-base text-dark-charcoal/80 max-w-lg mb-8">
                                        {slide.description}
                                    </p>
                                    <button className="flex items-center gap-2 font-sans font-medium text-dark-charcoal group w-fit">
                                        Discover More
                                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                    </button>
                                </div>

                                <div className="w-full h-[300px] md:h-[600px]">
                                    <img
                                        src={slide.image}
                                        alt={slide.title}
                                        className="w-full h-full object-cover rounded-2xl shadow-lg"
                                    />
                                </div>

                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedRoom;