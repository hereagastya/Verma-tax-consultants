import { FileText, Calculator, Building2, ClipboardCheck, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Income Tax',
    description: 'Expert filing and planning services',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Indian/Tax context
    color: 'bg-green-100'
  },
  {
    icon: Calculator,
    title: 'GST Compliance',
    description: 'Registration & monthly return filings',
    image: 'https://images.unsplash.com/photo-1628348070889-188e7b7eb773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Calculator/Money
    color: 'bg-gold-100'
  },
  {
    icon: Building2,
    title: 'Company Reg.',
    description: 'Start your Pvt Ltd or LLP today',
    image: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Modern Office
    color: 'bg-green-100'
  },
  {
    icon: ClipboardCheck,
    title: 'Auditing',
    description: 'Statutory & Internal Audit services',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Signing papers
    color: 'bg-gold-100'
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-green-600 font-bold tracking-wider uppercase text-sm">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold text-green-950 mt-3 mb-4 leading-tight">
              Comprehensive Financial <br />Solutions
            </h2>
            <p className="text-gray-600 text-lg">
              Tailored services to meet the diverse needs of businesses across India.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-green-700 font-semibold hover:gap-3 transition-all">
            View All Services <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
                {/* Image Background */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className={`${service.color} w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="h-7 w-7 text-green-900" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-green-100 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {service.description}
                  </p>
                  <div className="flex items-center text-gold-400 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    Learn More <ArrowRight className="h-4 w-4 ml-2" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-12 text-center md:hidden">
          <button className="inline-flex items-center gap-2 text-green-700 font-semibold border border-green-200 px-6 py-3 rounded-full hover:bg-green-50">
            View All Services <ArrowRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
