import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-16 min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-bg.png)',
        }}
      ></div>

      {/* Green Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-900/90 to-green-800/85"></div>

      {/* Additional Overlay for Depth */}
      <div className="absolute inset-0 hero-overlay opacity-60"></div>

      {/* Geometric Decorative Elements */}
      <div className="absolute top-1/4 right-32 grid-cross opacity-50"></div>
      <div className="absolute top-1/3 left-40 grid-cross opacity-40"></div>
      <div className="absolute bottom-1/4 right-1/4 grid-cross opacity-30"></div>
      <div className="absolute bottom-1/3 left-1/3 grid-cross opacity-35"></div>

      {/* Decorative Blur Elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"></div>

      {/* Geometric Shapes - Gold Accent */}
      <div className="absolute bottom-1/4 right-20 w-32 h-32 bg-gold-400/10 transform rotate-45"></div>
      <div className="absolute top-1/3 left-1/4 w-24 h-24 bg-green-300/10 transform rotate-12"></div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Column - Image (Swapped) */}
          <div className="relative lg:justify-self-start order-2 lg:order-1">
            <div className="relative">
              {/* Image Container with rounded corners */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-md lg:max-w-lg border-4 border-white/10">
                <img
                  src="https://cdn.pixabay.com/photo/2014/08/07/07/37/indian-412243_1280.jpg"
                  alt="Verma Tax Consultants Office"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Decorative elements around image */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-500/20 rounded-lg transform -rotate-12 -z-10"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-green-400/20 rounded-lg transform rotate-12 -z-10"></div>
            </div>
          </div>

          {/* Right Column - Text Content (Swapped) */}
          <div className="text-left lg:text-right animate-fade-in order-1 lg:order-2">
            {/* Explore Badge */}
            <button
              onClick={scrollToAbout}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8 hover:bg-green-800/20 transition-all duration-300 group ring-1 ring-gold-400/30"
            >
              <span className="text-gold-400 text-sm font-medium">
                Premier CA Firm in Jaipur
              </span>
              <ArrowRight className="w-4 h-4 text-gold-400 transform rotate-90 group-hover:translate-y-1 transition-transform" />
            </button>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 text-white leading-tight">
              Expert Financial
              <br />
              <span className="text-gold-400">Guidance & Growth</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl mb-10 text-gray-200 max-w-xl leading-relaxed ml-auto">
              Verma Tax Consultants provides top-tier accounting and strategic tax planning for sustainable business success.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <button
                onClick={scrollToContact}
                className="btn-primary inline-flex items-center justify-center gap-2 group text-green-950 bg-gold-400 hover:bg-gold-500"
              >
                Schedule Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
