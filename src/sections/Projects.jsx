import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

import narutoImg from '../assets/projects/naruto.png';
import weatherImg from '../assets/projects/weather.jpg';
import paytmImg from '../assets/projects/paytm.jpg';

const projects = [
    {
        title: 'Web Design',
        subtitle: 'Naruto Fan Website',
        image: narutoImg,
        description: 'The Naruto Website is a personal project aimed at showcasing my HTML and CSS skills. Inspired by the popular anime series Naruto, the website features a clean and modern design with a focus on user experience.',
        link: 'https://enoshraju.github.io/Naruto-fan-web/',
        github: 'https://github.com/ENOSHRAJU/Naruto-fan-web',
        tags: ['HTML', 'CSS', 'Design']
    },
    {
        title: 'Weather API',
        subtitle: 'Weather Forecast App',
        image: weatherImg,
        description: 'Developed a weather API project using HTML, CSS, and JavaScript. Enables users to access detailed weather information for specific locations using fetch API.',
        link: 'https://enoshraju.github.io/Weather-api/',
        github: 'https://github.com/ENOSHRAJU/Weather-api',
        tags: ['HTML', 'CSS', 'JavaScript', 'API']
    },
    {
        title: 'Paytm Clone',
        subtitle: 'Responsive Clone',
        image: paytmImg,
        description: 'Developed a responsive clone of the Paytm website using HTML and CSS. Features a clean and modern design, focusing on providing a user-friendly experience across all devices.',
        link: 'https://enoshraju.github.io/PAYTM-CLONE/',
        github: 'https://github.com/ENOSHRAJU/PAYTM-CLONE',
        tags: ['HTML', 'CSS', 'Responsive']
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-white transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-primary mb-4">Projects</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white flex flex-col"
                        >
                            {/* Image */}
                            <div className="relative h-56 overflow-hidden shrink-0">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors"
                                        title="View Live"
                                    >
                                        <FaExternalLinkAlt />
                                    </a>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors"
                                        title="View Code"
                                    >
                                        <FaGithub />
                                    </a>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-primary mb-1">{project.title}</h3>
                                <h4 className="text-secondary font-medium text-sm mb-3">{project.subtitle}</h4>
                                <p className="text-gray-600 text-sm mb-4 flex-grow text-justify">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs font-medium bg-secondary text-white rounded-full shadow-sm"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
