import { ArrowRight, ArrowLeft } from 'react-feather';
import { useLayoutEffect, useRef } from 'react'; 
import gsap from 'gsap';
const img1 = "https://images.pexels.com/photos/1129413/pexels-photo-1129413.jpeg";
const img2 = "https://images.pexels.com/photos/827518/pexels-photo-827518.jpeg";

const About = () => {
    const sectionRef = useRef(null);
    const img1Ref = useRef(null);
    const img2Ref = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
            });
            tl.from(sectionRef.current, { opacity: 0, y: 50, duration: 0.8 });


            gsap.matchMedia().add("(min-width: 768px)", () => {
                gsap.to(img1Ref.current, {
                    y: -100,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1.5,
                    },
                });

                gsap.to(img2Ref.current, {
                    y: 100,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1.5,
                    },
                });

            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" className=" w-full py-20 md:py-32" ref={sectionRef}>
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    <div className="flex flex-col">
                        <h2 className="font-serif text-5xl md:text-7xl font-medium text-dark-charcoal mb-6">
                            We Are <br /> Grover-Decor
                        </h2>
                        <p className="font-sans text-base text-dark-charcoal/80 max-w-md mb-8">
                            Grover-Decor is a modern home decor studio rooted in
                            simplicity, function, and emotional connection. We believe
                            your space should tell your story — quietly, beautifully,
                            and with purpose.
                        </p>
                        <div className="flex gap-4">
                            <button className="w-12 h-12 rounded-full border border-dark-charcoal/20 text-dark-charcoal flex items-center justify-center hover:bg-dark-charcoal hover:text-white transition-colors">
                                <ArrowLeft size={20} />
                            </button>
                            <button className="w-12 h-12 rounded-full border border-dark-charcoal/20 text-dark-charcoal flex items-center justify-center hover:bg-dark-charcoal hover:text-white transition-colors">
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="relative h-[300px] md:h-[500px]">
                        <img
                            ref={img1Ref}
                            src={img1}
                            alt="Modern dining room"
                            className="absolute top-0 left-0 w-2/3 rounded-2xl object-cover h-4/5 shadow-lg"
                        />
                        <img
                            ref={img2Ref}
                            src={img2}
                            alt="Minimalist living room"
                            className="absolute bottom-0 right-0 w-1/2 rounded-2xl object-cover h-1/2 shadow-xl"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;