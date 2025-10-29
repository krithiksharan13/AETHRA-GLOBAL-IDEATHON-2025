
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const Badge: React.FC<{ color: string; level: string; requirement: string }> = ({ color, level, requirement }) => (
    <div className="text-center">
        <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-5xl mb-3 ${color}`}>
            🏅
        </div>
        <h3 className="text-xl font-bold text-vc-dark-green">{level}</h3>
        <p className="text-gray-600">{requirement}</p>
    </div>
);

const VolunteeringPage: React.FC = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h1 className="text-5xl font-extrabold text-center mb-4 text-vc-dark-green">Become an Accessibility Champion!</h1>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Join our mission to create a more inclusive world. Your contributions help thousands of people navigate their cities with confidence.
          </p>
        </AnimatedSection>

        <div className="bg-vc-light-bg p-12 rounded-lg shadow-lg mb-20">
             <AnimatedSection>
                <h2 className="text-3xl font-bold text-center mb-8 text-vc-dark-green">Our Badge System</h2>
             </AnimatedSection>
            <div className="grid sm:grid-cols-3 gap-8">
                <AnimatedSection>
                   <Badge color="bg-yellow-200" level="Bronze" requirement="Verified 10 places" />
                </AnimatedSection>
                 <AnimatedSection delay="delay-200">
                   <Badge color="bg-gray-300" level="Silver" requirement="Verified 25 places" />
                </AnimatedSection>
                 <AnimatedSection delay="delay-400">
                   <Badge color="bg-yellow-400" level="Gold" requirement="Verified 50+ places" />
                </AnimatedSection>
            </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-center mb-8 text-vc-dark-green">Join the Team</h2>
            <form className="bg-white p-8 rounded-lg shadow-2xl space-y-6">
              <div>
                <label htmlFor="name" className="block text-lg font-medium text-gray-700">Name</label>
                <input type="text" id="name" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-vc-teal focus:border-vc-teal text-lg" />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg font-medium text-gray-700">Email</label>
                <input type="email" id="email" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-vc-teal focus:border-vc-teal text-lg" />
              </div>
              <div>
                <label htmlFor="city" className="block text-lg font-medium text-gray-700">City</label>
                <input type="text" id="city" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-vc-teal focus:border-vc-teal text-lg" />
              </div>
              <div>
                <label htmlFor="volunteering-type" className="block text-lg font-medium text-gray-700">Preferred Volunteering Type</label>
                <select id="volunteering-type" className="mt-1 block w-full px-4 py-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-vc-teal focus:border-vc-teal text-lg">
                  <option>Verifying Locations</option>
                  <option>Testing App Features</option>
                  <option>Spreading Awareness</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-vc-teal hover:bg-vc-dark-green text-white font-bold py-4 px-4 rounded-md transition duration-300 text-xl">Sign Up to Volunteer</button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default VolunteeringPage;
