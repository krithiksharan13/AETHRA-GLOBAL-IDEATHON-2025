
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { LocationPinIcon } from '../components/icons/LocationPinIcon';
import { MailIcon } from '../components/icons/MailIcon';
import { LinkedInIcon } from '../components/icons/LinkedInIcon';
import { InstagramIcon } from '../components/icons/InstagramIcon';
import { XIcon } from '../components/icons/XIcon';

const ContactPage: React.FC = () => {
  return (
    <div className="py-20 bg-vc-light-bg">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h1 className="text-5xl font-extrabold text-center mb-4 text-vc-dark-green">Get in Touch</h1>
          <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
            Have questions, feedback, or want to partner with us? We'd love to hear from you.
          </p>
        </AnimatedSection>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <AnimatedSection>
            <form className="bg-white p-8 rounded-lg shadow-2xl space-y-6">
                <h2 className="text-3xl font-bold mb-6 text-vc-dark-green">Send us a Message</h2>
              <div>
                <label htmlFor="name" className="block text-lg font-medium text-gray-700">Name</label>
                <input type="text" id="name" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-vc-teal focus:border-vc-teal text-lg" placeholder="Your Name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg font-medium text-gray-700">Email</label>
                <input type="email" id="email" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-vc-teal focus:border-vc-teal text-lg" placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-lg font-medium text-gray-700">Message</label>
                <textarea id="message" rows={5} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-vc-teal focus:border-vc-teal text-lg" placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full bg-vc-teal hover:bg-vc-dark-green text-white font-bold py-4 px-4 rounded-md transition duration-300 text-xl">Submit</button>
            </form>
          </AnimatedSection>
          <AnimatedSection delay="delay-200">
            <div className="bg-white p-8 rounded-lg shadow-2xl space-y-8">
              <h2 className="text-3xl font-bold mb-2 text-vc-dark-green">Contact Details</h2>
               <div>
                  <div className="flex items-center text-lg text-gray-700 mb-2">
                    <LocationPinIcon className="w-6 h-6 mr-3 text-vc-teal" />
                    <span>University of Leeds, UK</span>
                  </div>
                   <div className="flex items-center text-lg text-gray-700">
                    <MailIcon className="w-6 h-6 mr-3 text-vc-teal" />
                    <span>teamvoicecity@gmail.com</span>
                  </div>
               </div>
               <div>
                <h3 className="text-2xl font-bold text-vc-dark-green mb-4">Connect on Socials</h3>
                 <div className="flex space-x-6">
                  <a href="#" className="text-vc-dark-green hover:text-vc-teal transition-colors" aria-label="LinkedIn"><LinkedInIcon className="w-8 h-8"/></a>
                  <a href="#" className="text-vc-dark-green hover:text-vc-teal transition-colors" aria-label="Instagram"><InstagramIcon className="w-8 h-8"/></a>
                  <a href="#" className="text-vc-dark-green hover:text-vc-teal transition-colors" aria-label="X (formerly Twitter)"><XIcon className="w-8 h-8"/></a>
                </div>
               </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
