import React from 'react';
import { Twitter, Instagram, Youtube, MessageCircle } from 'react-feather';
import toast from 'react-hot-toast';

const Footer = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Your message has been sent!');
        e.target.reset();
    };

    return (
        <section className="w-full py-10 md:py-16 mt-10 border-t border-dark-charcoal/10">
            <div className="max-w-screen-xl mx-auto px-4">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

                    <div className="flex flex-col">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark-charcoal mb-4">
                            Grover-Decor
                        </h2>
                        <p className="font-sans text-base text-dark-charcoal/80 max-w-sm mb-8">
                            Let's create a space that tells your story.
                            Get in touch with us to start your design journey.
                        </p>

                        <div className="flex gap-6 font-sans font-medium text-dark-charcoal mb-8">
                            <a href="#" className="hover:opacity-70">Shop</a>
                            <a href="#" className="hover:opacity-70">About</a>
                            <a href="#" className="hover:opacity-70">Design Journal</a>
                        </div>

                        <a
                            href="https://wa.me/YOUR_NUMBER_HERE" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-fit bg-green-500 text-white px-5 py-3 rounded-full font-medium shadow-lg hover:bg-green-600 transition-colors mb-8"
                        >
                            <MessageCircle size={20} />
                            Chat on WhatsApp
                        </a>

                        <div className="flex gap-4 text-dark-charcoal">
                            <a href="#" className="hover:opacity-70"><Twitter size={30} /></a>
                            <a href="#" className="hover:opacity-70"><Instagram size={30} /></a>
                            <a href="#" className="hover:opacity-70"><Youtube size={30} /></a>
                        </div>

                        <div>
                            <h1 className="mt-10 text-5xl">GROVER-DECOR</h1>
                            <p className="text-3xl">Address: Shop No 1, Dehradun Rd, near Deep Residency, Ganeshpur, Roorkee, Shafipur, Uttarakhand 247667</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-serif text-3xl font-medium text-dark-charcoal mb-8">
                            Get in Touch
                        </h3>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                className="w-full bg-transparent border-b border-dark-charcoal/30 py-3 font-sans focus:outline-none focus:border-dark-charcoal"
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                className="w-full bg-transparent border-b border-dark-charcoal/30 py-3 font-sans focus:outline-none focus:border-dark-charcoal"
                            />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Your Phone (Optional)"
                                className="w-full bg-transparent border-b border-dark-charcoal/30 py-3 font-sans focus:outline-none focus:border-dark-charcoal"
                            />
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                required
                                rows="4"
                                className="w-full bg-transparent border-b border-dark-charcoal/30 py-3 font-sans focus:outline-none focus:border-dark-charcoal resize-none"
                            ></textarea>
                            <button
                                type="submit"
                                className="w-fit bg-dark-charcoal text-white font-sans font-medium px-8 py-3 rounded-full hover:bg-opacity-80 transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                <div className="w-full text-center mt-24 pt-8 border-t border-dark-charcoal/10">
                    <p className="font-sans text-sm text-dark-charcoal/60">
                        © 2025 Grover-Decor. All Rights Reserved.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default Footer;