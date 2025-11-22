import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-gray-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-primary mb-4">Contact Me</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1"
                    >
                        <h3 className="text-2xl font-bold text-primary mb-8">Lets Discuss Your Project</h3>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4 group">
                                <div className="p-4 bg-white rounded-xl shadow-md text-gray-400 group-hover:text-white group-hover:bg-secondary transition-all duration-300 text-xl">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-primary mb-1 group-hover:text-secondary transition-colors">Phone</h4>
                                    <p className="text-gray-600">+91 6300974830</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-4 bg-white rounded-xl shadow-md text-gray-400 group-hover:text-white group-hover:bg-secondary transition-all duration-300 text-xl">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-primary mb-1 group-hover:text-secondary transition-colors">Email</h4>
                                    <a href="mailto:enoshraj76@gmail.com" className="text-gray-600 hover:text-secondary transition-colors">
                                        enoshraj76@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-4 bg-white rounded-xl shadow-md text-gray-400 group-hover:text-white group-hover:bg-secondary transition-all duration-300 text-xl">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-primary mb-1 group-hover:text-secondary transition-colors">Address</h4>
                                    <p className="text-gray-600">Hyderabad, Telangana</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex-1"
                    >
                        <form
                            action="https://formsubmit.co/enoshraj76@gmail.com"
                            method="POST"
                            className="bg-white p-8 rounded-2xl shadow-lg"
                        >
                            <div className="mb-6">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-primary"
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-primary"
                                />
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Subject"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-primary"
                                />
                            </div>
                            <div className="mb-6">
                                <textarea
                                    name="message"
                                    rows="6"
                                    placeholder="Message"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-primary resize-none"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-accent transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                            >
                                Send Message <FaPaperPlane />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
