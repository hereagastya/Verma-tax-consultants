import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Rajesh Kumar",
        role: "Director, TechFlow Solutions",
        content: "Verma Tax Consultants have been instrumental in streamlining our company's financial compliance. Their expertise in GST and corporate tax planning has saved us significant resources.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100",
        rating: 5
    },
    {
        name: "Priya Sharma",
        role: "Founder, GreenLeaf Organics",
        content: "The level of professionalism and dedication shown by the team is unmatched. They handled our startup registration and initial compliance seamlessly. Highly recommended!",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
        rating: 5
    },
    {
        name: "Amit Patel",
        role: "CEO, BuildRight Infra",
        content: "We've been associated with them for over 5 years. Their proactive approach to financial planning and audit services has helped us grow our business with confidence.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100",
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-gradient-to-b from-green-50/50 to-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-200 to-transparent"></div>
            <div className="absolute right-0 top-1/4 w-64 h-64 bg-gold-200/20 rounded-full blur-3xl"></div>
            <div className="absolute left-0 bottom-1/4 w-64 h-64 bg-green-200/20 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-green-900 mb-4">
                        Client Stories
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Trusted by businesses and individuals across the region
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="glass-card p-8 rounded-2xl relative group hover:bg-white/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-green-100/50"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-6 right-6 text-gold-200 group-hover:text-gold-400 transition-colors">
                                <Quote className="h-12 w-12 opacity-50" />
                            </div>

                            {/* Rating */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-gray-600 mb-8 leading-relaxed relative z-10">
                                "{testimonial.content}"
                            </p>

                            {/* Author Info */}
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-600 rounded-full blur opacity-40"></div>
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-white relative z-10"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-green-900">{testimonial.name}</h4>
                                    <p className="text-sm text-green-600">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
