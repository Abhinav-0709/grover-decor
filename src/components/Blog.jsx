import { ArrowRight } from 'react-feather';
import AnimatedSection from './AnimatedSection';

const blogImages = [
    "https://images.pexels.com/photos/16398267/pexels-photo-16398267.jpeg",
    "https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg",
    "https://images.pexels.com/photos/3826676/pexels-photo-3826676.jpeg",
];

const blogPosts = [
    {
        image: blogImages[0],
        date: "23 May 2025",
        title: "Discover how to create a sleep space that feels soft, quiet, and deeply personal.",
    },
    {
        image: blogImages[1],
        date: "8 April 2025",
        title: "Design tips for crafting a living area that welcomes calm, connection, and breath.",
    },
    {
        image: blogImages[2],
        date: "6 June 2025",
        title: "Learn how space and simplicity turn meals into rituals.",
    }
];

const Blog = () => {
    return (
        <AnimatedSection className="w-full py-32">
            <div className="max-w-screen-xl mx-auto px-4">

                <div className="text-center max-w-2xl mx-auto mb-20">
                    <h2 className="font-serif text-6xl font-medium text-dark-charcoal mb-6">
                        Calm, Minimal & Thoughtful
                    </h2>
                    <p className="font-sans text-base text-dark-charcoal/80">
                        Step into curated stories, thoughtful styling guides, and quiet moments
                        of inspiration that shape the essence of every Grover-Decor space.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <div key={post.title} className="flex flex-col">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="h-80 w-full object-cover rounded-2xl mb-6"
                            />
                            <p className="font-sans text-xs uppercase tracking-widest text-dark-charcoal/70 mb-2">
                                {post.date}
                            </p>
                            <h3 className="font-serif text-xl font-medium text-dark-charcoal mb-3 flex-grow">
                                {post.title}
                            </h3>
                            <button className="flex items-center gap-2 font-sans font-medium text-dark-charcoal group w-fit">
                                Read More
                                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </AnimatedSection>
    );
};

export default Blog;