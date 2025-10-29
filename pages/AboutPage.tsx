
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { CommunityIcon } from '../components/icons/CommunityIcon';
import { AiIcon } from '../components/icons/AiIcon';
import { AccessibilityIcon } from '../components/icons/AccessibilityIcon';

const PillarCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg text-center">
    <div className="flex justify-center items-center mb-4 w-16 h-16 mx-auto bg-vc-teal rounded-full text-white">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-2 text-vc-dark-green">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const AboutPage: React.FC = () => {
  return (
    <div className="py-20 bg-vc-light-bg">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h1 className="text-5xl font-extrabold text-center mb-12 text-vc-dark-green">About VoiceCity</h1>
        </AnimatedSection>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <AnimatedSection>
            <div className="bg-white p-10 rounded-lg shadow-xl">
              <h2 className="text-3xl font-bold text-vc-teal mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To empower individuals with disabilities by providing real-time, community-driven accessibility information, making cities more navigable and inclusive for everyone.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay="delay-200">
            <div className="bg-vc-dark-green text-white p-10 rounded-lg shadow-xl">
              <h2 className="text-3xl font-bold text-teal-300 mb-4">Our Vision</h2>
              <p className="text-lg leading-relaxed">
                A world where every city is inclusive, and accessibility is not an afterthought but a fundamental standard, ensuring spontaneous and independent urban exploration is a right for all.
              </p>
            </div>
          </AnimatedSection>
        </div>
        
        <AnimatedSection>
            <h2 className="text-4xl font-bold text-center mb-12 text-vc-dark-green">Our Three Pillars</h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection>
                <PillarCard 
                    icon={<CommunityIcon />} 
                    title="Community" 
                    description="Powered by real-time reviews and updates from a dedicated user base."
                />
            </AnimatedSection>
            <AnimatedSection delay="delay-200">
                <PillarCard 
                    icon={<AiIcon />} 
                    title="AI" 
                    description="Leveraging artificial intelligence to provide smart summaries and accessible navigation."
                />
            </AnimatedSection>
            <AnimatedSection delay="delay-400">
                <PillarCard 
                    icon={<AccessibilityIcon />} 
                    title="Accessibility" 
                    description="Designed with an inclusive interface to be usable by everyone, regardless of ability."
                />
            </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
