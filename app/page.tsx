
import Link from 'next/link';

const services = [
  { name: 'Plumber', icon: '🔧' },
  { name: 'Electrician', icon: '💡' },
  { name: 'Carpenter', icon: '🔨' },
  { name: 'Cook', icon: '🍳' },
  { name: 'Driver', icon: '🚗' },
  { name: 'Mechanic', icon: '👨‍🔧' },
];

export default function HomePage() {
  return (
    <div className="bg-black text-white">
      <main className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-5xl font-bold mb-4">Your One-Click Solution for Household Services</h2>
        <p className="text-xl mb-8">Get connected with trusted professionals for all your home needs.</p>
        <Link href="/track-job" className="btn-primary text-xl">Book a Service Now</Link>
      </main>

      <section className="bg-gray-900 py-16">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-8">Featured Services</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {services.map((service) => (
              <div key={service.name} className="bg-gray-800 p-6 rounded-lg text-center">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h4 className="text-xl font-semibold">{service.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
