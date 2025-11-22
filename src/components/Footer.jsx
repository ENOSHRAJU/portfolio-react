import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
    const socialLinks = [
        { icon: FaFacebookF, url: 'https://www.facebook.com/profile.php?id=100010452042546', color: '#1877F2' },
        { icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/enosh-raju-87854b166', color: '#0A66C2' },
        { icon: FaGithub, url: 'https://github.com/ENOSHRAJU', color: '#333' },
        { icon: FaEnvelope, url: 'mailto:enoshraj76@gmail.com', color: '#EA4335' },
    ];

    return (
        <footer className="bg-white dark:bg-dark pt-16 pb-8 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-primary dark:text-white">
                            KALIGITHI <span className="text-secondary">ENOSH</span>
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed max-w-xs text-justify">
                            A passionate backend developer building scalable and efficient applications. Let's create something amazing together.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group"
                                >
                                    <div
                                        className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-white text-sm transition-all duration-300 transform hover:-translate-y-1 hover:text-white hover:shadow-lg"
                                        style={{
                                            '--hover-bg': social.color
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = social.color}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
                                    >
                                        <social.icon />
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col md:items-end">
                        <div className="text-left">
                            <h3 className="text-lg font-bold text-primary dark:text-white mb-6">Get in Touch</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                                    <FaEnvelope className="mt-1 text-secondary" />
                                    <span>enoshraj76@gmail.com</span>
                                </li>
                                <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                                    <span className="font-semibold text-primary dark:text-white">Location:</span>
                                    <span>Hyderabad, Telangana</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-100 pt-8 flex justify-center items-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Enosh. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
