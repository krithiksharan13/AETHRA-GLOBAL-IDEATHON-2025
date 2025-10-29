
import React from 'react';
import { Link } from 'react-router-dom';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { XIcon } from './icons/XIcon';
import { LocationPinIcon } from './icons/LocationPinIcon';
import { MailIcon } from './icons/MailIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-vc-dark-green text-white pt-12 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Voice<span className="text-teal-400">City</span></h3>
            <p className="text-gray-300">Mapping Accessibility, One Voice at a Time.</p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center">
                <LocationPinIcon className="mr-2" /> University of Leeds, UK
              </li>
              <li className="flex items-center">
                <MailIcon className="mr-2" /> teamvoicecity@gmail.com
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-teal-400 transition-colors" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href="#" className="hover:text-teal-400 transition-colors" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#" className="hover:text-teal-400 transition-colors" aria-label="X (formerly Twitter)"><XIcon /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm flex flex-col sm:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} VoiceCity. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms</Link>
            <Link to="#" className="hover:text-white">Accessibility Statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
