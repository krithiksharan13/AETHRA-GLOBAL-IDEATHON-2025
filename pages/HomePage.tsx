import React from 'react';
import { Link } from 'react-router-dom';
import { WheelchairIcon } from '../components/icons/WheelchairIcon';
import { EarIcon } from '../components/icons/EarIcon';
import { EyeIcon } from '../components/icons/EyeIcon';
import AnimatedSection from '../components/AnimatedSection';

const HomePage: React.FC = () => {
  return (
    <div className="bg-vc-light-bg">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-white text-center">
        <div 
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589197992144-635b79a8352a?q=80&w=1600&h=900&fit=crop')" }}
          aria-label="Leeds city scape background"
        ></div>
        <div className="absolute top-0 left-0 w-full h-full bg-vc-dark-green opacity-60"></div>
        <div className="relative z-10 p-6">
          <div className="flex justify-center space-x-8 mb-4">
            <WheelchairIcon className="w-12 h-12 opacity-80" />
            <EarIcon className="w-12 h-12 opacity-80" />
            <EyeIcon className="w-12 h-12 opacity-80" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Mapping Accessibility, One Voice at a Time.
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
             VoiceCity is a community-powered accessibility mapping app that helps users find and review accessible public places in real time across the UK.
          </p>
          <div className="space-x-4">
            <Link to="/#map-view" className="bg-vc-teal hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 text-lg">
              Explore Map
            </Link>
            <Link to="/volunteering" className="bg-white text-vc-teal font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition duration-300 text-lg">
              Contribute Review
            </Link>
          </div>
        </div>
      </section>

      {/* Map View Section */}
      <section id="map-view" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-vc-dark-green mb-4">Real-Time Accessibility Map of Leeds</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
              Explore the city of Leeds with our interactive map. Future updates will overlay accessibility data from community reviews.
            </p>
          </AnimatedSection>
          <AnimatedSection delay="delay-200">
            <div className="relative w-full max-w-4xl mx-auto h-96 md:h-[500px] rounded-lg shadow-2xl overflow-hidden border-4 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d75470.19890695129!2d-1.644949539355462!3d53.80065110903328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48793e4ada64bd99%3A0x51adbAFD0213dca9!2sLeeds%2C%20UK!5e0!3m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map of Leeds"
              ></iframe>
            </div>
            <div className="mt-6">
                <p className="text-gray-600">Interactive map of Leeds. Contribute reviews to add accessibility data!</p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default HomePage;