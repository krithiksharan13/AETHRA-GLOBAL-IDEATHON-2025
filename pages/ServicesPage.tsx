
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const serviceData = [
  {
    icon: '👥',
    title: 'Crowdsourced Ratings',
    description: 'Real user feedback for every location. Get honest, up-to-date accessibility information from the community.',
  },
  {
    icon: '🗺️',
    title: 'AR Navigation & Voice Prompts',
    description: 'Guided routes that actively avoid inaccessible paths, steps, and other barriers, ensuring a smooth journey.',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Summaries',
    description: 'Quick insights like “Great for wheelchair users, limited hearing support” to help you make informed decisions.',
  },
  {
    icon: '🔊',
    title: 'Inclusive Interface',
    description: 'Full control with voice commands, high-contrast mode for visibility, and haptic feedback for intuitive use.',
  },
  {
    icon: '✅',
    title: 'Verified Business Badges',
    description: 'Official recognition for businesses that meet high accessibility standards, verified by our team and champions.',
  },
];

const ServiceCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-2xl font-bold mb-2 text-vc-dark-green">{title}</h3>
    <p className="text-gray-600 flex-grow">{description}</p>
  </div>
);


const ServicesPage: React.FC = () => {
  return (
    <div className="py-20 bg-vc-light-bg">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h1 className="text-5xl font-extrabold text-center mb-4 text-vc-dark-green">Our Features</h1>
          <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
            We've designed VoiceCity with powerful, user-centric features to make navigating the world easier and more accessible.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceData.map((service, index) => (
            <AnimatedSection key={service.title} delay={`delay-${index * 150}`}>
              <ServiceCard {...service} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
