
import { Search, User, Heart, Menu, X } from 'react-feather';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { text: "Home", href: "#home" },
    { text: "About", href: "#about" },
    { text: "Shop", href: "#shop" },
    { text: "Our Gallery", href: "#gallery" },
    { text: "Services", href: "#services" },
];

const Navbar = ({ isOpen, setIsOpen }) => {

    const menuVariants = {
        hidden: { opacity: 0, x: '100%' },
        visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
        exit: { opacity: 0, x: '100%', transition: { duration: 0.2, ease: 'easeIn' } }
    };

    return (
        <nav className="relative w-full px-4 md:px-10 py-5 flex justify-between items-center z-50">

            <button
                className="lg:hidden z-50 text-dark-charcoal"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <h1 className="text-2xl font-serif font-bold text-dark-charcoal z-50
                   absolute left-1/2 -translate-x-1/2
                   lg:static lg:left-0 lg:translate-x-0">
                Grover-Decor
            </h1>
            <div className="hidden lg:flex gap-8 absolute left-1/2 -translate-x-1/2">
                {navLinks.map((link) => (
                    <a
                        key={link.text}
                        href={link.href}
                        className="font-sans text-sm font-medium text-dark-charcoal hover:opacity-70 transition-opacity"
                    >
                        {link.text}
                    </a>
                ))}
            </div>

            <div className="flex gap-5 text-dark-charcoal">
                <Search size={20} className="cursor-pointer hover:opacity-70 transition-opacity" />
                <Heart size={20} className="cursor-pointer hover:opacity-70 transition-opacity" />
                <User size={20} className="cursor-pointer hover:opacity-70 transition-opacity" />
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed top-0 right-0 w-3/4 max-w-sm h-screen pt-24 px-8 pb-10 bg-beige 
                       flex flex-col items-start gap-6 z-40 shadow-2xl"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.text}
                                href={link.href}
                                className="font-serif text-3xl font-medium text-dark-charcoal hover:opacity-70"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.text}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;