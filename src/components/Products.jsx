import { ArrowRight } from 'react-feather';
import AnimatedSection from './AnimatedSection';

const productImages = {
    tiles: "https://images.pexels.com/photos/7828307/pexels-photo-7828307.jpeg",
    plywood: "https://images.pexels.com/photos/8447895/pexels-photo-8447895.jpeg",
    furniture: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1740&auto=format&fit=crop",
};

const productData = [
    {
        title: "Designer Tiles",
        description: "Durable and stylish tiles to transform any floor or wall.",
        image: productImages.tiles,
    },
    {
        title: "Plywood Works",
        description: "Custom cabinetry and structures from high-quality plywood.",
        image: productImages.plywood,
    },
    {
        title: "Handcrafted Furniture",
        description: "Timeless pieces designed for comfort, function, and beauty.",
        image: productImages.furniture,
    }
];

const Products = () => {
    return (
        <AnimatedSection id="shop" className="w-full py-32">
            <div className="max-w-screen-xl mx-auto px-4">

                <h2 className="font-serif text-6xl font-medium text-dark-charcoal text-center mb-20">
                    Explore Our Collection
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {productData.map((product) => (
                        <div key={product.title} className="flex flex-col">
                            <img
                                src={product.image}
                                alt={product.title}
                                className="h-80 w-full object-cover rounded-2xl mb-6 shadow-lg"
                            />
                            <h3 className="font-serif text-3xl font-medium text-dark-charcoal mb-2">
                                {product.title}
                            </h3>
                            <p className="font-sans text-base text-dark-charcoal/80 mb-4">
                                {product.description}
                            </p>
                            <button className="flex items-center gap-2 font-sans font-medium text-dark-charcoal group w-fit">
                                Shop Now
                                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </AnimatedSection>
    );
};

export default Products;