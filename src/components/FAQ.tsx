import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
    {
        question: "Do I need to file ITR if my income is taxable?",
        answer: "Yes, it is mandatory to file ITR if your total income exceeds the basic exemption limit. It is also beneficial for loan approvals and visa applications."
    },
    {
        question: "What documents are required for GST Registration?",
        answer: "Common documents include PAN card, Aadhaar card, business registration proof, bank account details, and office address proof."
    },
    {
        question: "How can I book a consultation?",
        answer: "You can book a consultation by filling out the 'Get in Touch' form on our website, calling our support number, or visiting our office."
    },
    {
        question: "Do you help with company formation?",
        answer: "Yes, we specialize in company incorporation (Private Limited, LLP, OPC) and offer end-to-end startup registration services."
    },
    {
        question: "Is my financial data secure?",
        answer: "Absolutely. We maintain strict confidentiality and data security protocols to ensure your financial information is safe."
    },
    {
        question: "What is the deadline for ITR filing?",
        answer: "Generally, the deadline for individuals is July 31st of the assessment year, but it can vary based on government notifications."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-green-50/30" id="faq">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-4">
                        <HelpCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <h2 className="text-4xl font-bold text-green-900 mb-4">
                        Common Questions
                    </h2>
                    <p className="text-xl text-gray-600">
                        Everything you need to know about our services and processes
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`group border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index
                                    ? 'bg-white border-green-500 shadow-xl ring-1 ring-green-500/20'
                                    : 'bg-white border-green-100 hover:border-green-300 hover:shadow-md'
                                }`}
                        >
                            <button
                                className="w-full px-8 py-6 text-left flex items-start justify-between focus:outline-none"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className={`text-lg font-bold pr-8 transition-colors ${openIndex === index ? 'text-green-800' : 'text-gray-900 group-hover:text-green-700'
                                    }`}>
                                    {faq.question}
                                </span>
                                <span className={`flex-shrink-0 ml-4 p-1 rounded-full border transition-all ${openIndex === index
                                        ? 'bg-green-600 border-green-600 text-white rotate-180'
                                        : 'bg-transparent border-gray-200 text-gray-400 group-hover:border-green-500 group-hover:text-green-500'
                                    }`}>
                                    {openIndex === index ? (
                                        <Minus className="h-5 w-5" />
                                    ) : (
                                        <Plus className="h-5 w-5" />
                                    )}
                                </span>
                            </button>

                            <div
                                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="px-8 pb-8 text-gray-600 leading-relaxed border-t border-dashed border-green-100 pt-4 mt-2 mx-6">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
