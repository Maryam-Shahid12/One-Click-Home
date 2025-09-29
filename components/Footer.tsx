
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-gray-800 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <div className="flex items-center justify-center md:justify-start mb-2">
              <Image src="/logo.svg" alt="ONE CLICK HOME Logo" width={40} height={40} />
              <h3 className="text-2xl font-bold text-white ml-2">ONE CLICK HOME</h3>
            </div>
            <p className="text-gray-400">&copy; 2024 ONE CLICK HOME. All rights reserved.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center">
            <div className="text-center md:text-left mb-6 md:mb-0 md:mr-12">
              <h4 className="text-lg font-semibold text-white mb-2">Navigate</h4>
              <ul className="text-gray-400">
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-white mb-2">Follow Us</h4>
              <div className="flex justify-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-white"><FaFacebook size={24} /></a>
                <a href="#" className="text-gray-400 hover:text-white"><FaTwitter size={24} /></a>
                <a href="#" className="text-gray-400 hover:text-white"><FaInstagram size={24} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
