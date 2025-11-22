import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaCloudDownloadAlt } from 'react-icons/fa';

const About = () => {
    return (
        <section id="about" className="py-20 bg-white transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-primary mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-12 items-start">
                    {/* Left Side - Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1"
                    >
                        <h3 className="text-2xl font-semibold text-primary mb-4">
                            I am Enosh
                        </h3>
                        <h4 className="text-xl text-gray-600 mb-6">
                            A <span className="text-secondary font-medium">Software Developer</span> from <span className="text-secondary font-medium">Hyderabad</span>
                        </h4>
                        <p className="text-gray-600 mb-6 leading-relaxed text-justify">
                            I am a passionate backend developer with experience in building scalable and efficient applications using Java, Spring Boot, and microservices. Currently working as a Junior Java Engineer at Tata Consultancy Services, I have optimized RESTful APIs, improved database performance, and led agile teams as a Scrum Master. Previously, during my internship at Innomatics Research Labs, I gained hands-on experience in full-stack development. I have also showcased my technical and collaborative skills by participating in the Asia E-Bike Challenge, where my team won awards for Best Aesthetics, Ergonomics, and Build Quality. Constantly learning and growing, I am dedicated to building high-performance applications that solve real-world problems.
                        </p>

                        <div className="flex gap-8 mb-8">
                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="text-secondary text-xl" />
                                <span className="font-medium text-primary">2+ Years Experience</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="text-secondary text-xl" />
                                <span className="font-medium text-primary">Java Backend Engineer</span>
                            </div>
                        </div>

                        <a
                            href="/Enosh-Resume.pdf"
                            download="Enosh-Resume.pdf"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-secondary text-white rounded-full font-medium hover:bg-accent transition-all shadow-lg hover:shadow-secondary/30 transform hover:scale-105"
                        >
                            Download CV <FaCloudDownloadAlt />
                        </a>
                    </motion.div>

                    {/* Right Side - Experience Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex-1 flex flex-col gap-6 w-full"
                    >
                        <div className="bg-secondary p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-white">
                            <h3 className="text-xl font-bold text-white mb-1">Assistant System Engineer</h3>
                            <h4 className="text-white font-medium mb-2">Tata Consultancy Services</h4>
                            <p className="text-white/80 text-sm">Jun 2023 - Present</p>
                        </div>

                        <div className="bg-secondary p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-white">
                            <h3 className="text-xl font-bold text-white mb-1">Full Stack Engineer</h3>
                            <h4 className="text-white font-medium mb-2">Innomatics Research Labs</h4>
                            <p className="text-white/80 text-sm">Feb 2023 - Apr 2023</p>
                        </div>

                        <div className="bg-secondary p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-white">
                            <h3 className="text-xl font-bold text-white mb-1">Integrated Dual Degree (BTech + MTech)</h3>
                            <h4 className="text-white font-medium mb-2">JNTUH College of Engineering</h4>
                            <p className="text-white/80 text-sm">Aug 2017 - May 2022</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
