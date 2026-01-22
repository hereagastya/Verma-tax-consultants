import { Award, Users, Target, Shield, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-green-50/20 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-100/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold-100/30 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold-200 rounded-tl-3xl opacity-50"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-200 rounded-br-3xl opacity-50"></div>
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80"
                alt="Office Team"
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
              />
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur shadow-lg p-6 rounded-xl max-w-xs border-l-4 border-green-600">
                <p className="text-4xl font-bold text-green-800 mb-1">15+</p>
                <p className="text-gray-600 font-medium">Years of Delivering Excellence in Financial Services</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h4 className="text-gold-600 font-bold tracking-wider uppercase text-sm mb-3">Who We Are</h4>
            <h2 className="text-4xl lg:text-5xl font-bold text-green-950 mb-6 leading-tight">
              Verma Tax Consultants
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Based in Jaipur, Verma Tax Consultants is a premier Chartered Accountancy firm dedicated to simplifying finance for businesses and individuals. We move beyond traditional consulting to become your strategic growth partners.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our team of expert CAs and financial analysts work tirelessly to ensure compliance while maximizing your financial potential. From complex audits to strategic tax planning, we handle it all with precision and integrity.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded-lg text-green-700 mt-1">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Strategic Planning</h5>
                  <p className="text-sm text-gray-500">Long-term financial roadmaps</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded-lg text-green-700 mt-1">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Client Centric</h5>
                  <p className="text-sm text-gray-500">Personalized solutions</p>
                </div>
              </div>
            </div>

            <button className="group flex items-center gap-2 px-8 py-4 bg-green-900 text-white rounded-full hover:bg-green-800 transition-all font-medium shadow-lg hover:shadow-green-900/30">
              More About Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Stats Row - Redesigned */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-y border-green-900/10 py-12">
          <div className="text-center md:text-left md:border-r border-green-900/10 last:border-0 px-4">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <Award className="w-8 h-8 text-gold-500" />
              <span className="text-4xl font-bold text-green-900">500+</span>
            </div>
            <p className="text-gray-500 font-medium ml-11">Happy Clients Served</p>
          </div>
          <div className="text-center md:text-left md:border-r border-green-900/10 last:border-0 px-4">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <Shield className="w-8 h-8 text-gold-500" />
              <span className="text-4xl font-bold text-green-900">100%</span>
            </div>
            <p className="text-gray-500 font-medium ml-11">Data Privacy & Security</p>
          </div>
          <div className="text-center md:text-left md:border-r border-green-900/10 last:border-0 px-4">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <Users className="w-8 h-8 text-gold-500" />
              <span className="text-4xl font-bold text-green-900">25+</span>
            </div>
            <p className="text-gray-500 font-medium ml-11">Expert Team Members</p>
          </div>
          <div className="text-center md:text-left last:border-0 px-4">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <Target className="w-8 h-8 text-gold-500" />
              <span className="text-4xl font-bold text-green-900">24/7</span>
            </div>
            <p className="text-gray-500 font-medium ml-11">Client Support</p>
          </div>
        </div>

      </div>
    </section>
  );
}
