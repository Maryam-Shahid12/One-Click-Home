
const faqs = [
  {
    question: 'What is ONE CLICK HOME?',
    answer: 'ONE CLICK HOME is a platform that connects users with trusted professionals for various household services.',
  },
  {
    question: 'How do I book a service?',
    answer: 'You can book a service by clicking the "Book a Service Now" button on the homepage and filling out the required details.',
  },
  {
    question: 'Can I track the status of my booked service?',
    answer: 'Yes, you can track the status of your job in real-time using the "Track Job" page.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, debit cards, and online payment methods.',
  },
];

export default function FAQPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index}>
                <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
