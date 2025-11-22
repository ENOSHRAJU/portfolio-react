import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-scroll';
import profileImg from '../assets/images/myphoto.jpg';

const Hero = () => {
    const socialLinks = [
        { icon: FaFacebookF, url: 'https://www.facebook.com/profile.php?id=100010452042546', color: '#1877F2' },
        { icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/enosh-raju-87854b166', color: '#0A66C2' },
        { icon: FaGithub, url: 'https://github.com/ENOSHRAJU', color: '#333' },
        { icon: FaEnvelope, url: 'mailto:enoshraj76@gmail.com', color: '#EA4335' },
    ];

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[100px]" />
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between w-full gap-12">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex-1 text-center md:text-left"
                >
                    <h2 className="text-xl md:text-2xl font-semibold text-secondary mb-2">Hi, I am Enosh</h2>
                    <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight">
                        Software <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                            Developer
                        </span>
                    </h1>
                    <p className="text-gray-600 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed text-justify">
                        A passionate backend developer proficient in <span className="text-secondary font-medium">Java</span>, <span className="text-secondary font-medium">Spring</span>, <span className="text-secondary font-medium">Springboot</span>, and <span className="text-secondary font-medium">MySQL</span> with a knack for building scalable efficient applications.
                    </p>

                    {/* Social Icons */}
                    <div className="flex justify-center md:justify-start space-x-4 mb-8">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group"
                            >
                                <div
                                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-lg transition-all duration-300 transform hover:-translate-y-1 hover:text-white hover:shadow-lg"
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

                    <Link to="contact" smooth={true} duration={500} offset={-70}>
                        <button className="px-8 py-3 bg-secondary text-white rounded-full font-medium hover:bg-accent transition-all shadow-lg hover:shadow-secondary/30 transform hover:scale-105">
                            Contact Me
                        </button>
                    </Link>
                </motion.div>

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="flex-1 flex justify-center md:justify-end"
                >
                    <div className="relative w-64 h-64 md:w-96 md:h-96">
                        <div className="absolute inset-0 bg-secondary rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-[spin_10s_linear_infinite] opacity-20 blur-md"></div>
                        <img
                            src={profileImg}
                            alt="Enosh"
                            className="relative w-full h-full object-cover rounded-[30%_70%_70%_30%/30%_30%_70%_70%] border-4 border-white shadow-2xl animate-[morph_8s_ease-in-out_infinite]"
                        />
                    </div>
                </motion.div>
            </div>

        </section>
    );
};

export default Hero;
