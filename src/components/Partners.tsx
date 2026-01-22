export default function Partners() {
    const partners = [
        { name: 'Zendesk', opacity: 0.5 },
        { name: 'Bitbucket', opacity: 0.5 },
        { name: 'Bubble', opacity: 0.5 },
        { name: 'Blueberry', opacity: 0.5 },
    ];

    return (
        <section className="py-16 bg-gradient-to-b from-green-50/20 to-white border-t border-green-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-green-700 text-sm uppercase tracking-wider mb-10 font-semibold">
                    Trusted by leading companies
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
                    {partners.map((partner, index) => (
                        <div
                            key={index}
                            className="text-green-400 hover:text-green-600 transition-colors duration-300 text-2xl font-bold"
                            style={{ opacity: partner.opacity }}
                        >
                            {partner.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
