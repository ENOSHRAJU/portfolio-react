import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap,
    FaDocker, FaGitAlt, FaDatabase
} from 'react-icons/fa';
import {
    SiSpring, SiSpringboot, SiSpringsecurity, SiHibernate, SiFlask,
    SiPostgresql, SiMysql, SiApachemaven, SiApachetomcat, SiIntellijidea,
    SiEclipseide, SiPostman, SiSwagger, SiJson, SiXml, SiTailwindcss
} from 'react-icons/si';
import { VscVscode } from "react-icons/vsc";

const skills = [
    { name: 'Java', icon: FaJava, color: '#007396' },
    { name: 'Python', icon: FaPython, color: '#3776AB' },
    { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
    { name: 'Spring Security', icon: SiSpringsecurity, color: '#6DB33F' },
    { name: 'Microservices', icon: SiSpring, color: '#6DB33F' },
    { name: 'Hibernate', icon: SiHibernate, color: '#59666C' },
    { name: 'React.js', icon: FaReact, color: '#61DAFB' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
    { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
    { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38B2AC' },
    { name: 'Docker', icon: FaDocker, color: '#2496ED' },
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'Maven', icon: SiApachemaven, color: '#C71A36' },
    { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    { name: 'Flask', icon: SiFlask, color: '#000000' },
    { name: 'IntelliJ', icon: SiIntellijidea, color: '#000000' },
    { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
];

const Skills = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % skills.length);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="skills" className="py-20 bg-gray-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-primary mb-4">Skills</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    {skills.map((skill, index) => {
                        const Icon = skill.icon;
                        const isActive = index === activeIndex;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.2 }}
                                whileHover={{
                                    scale: 1.1,
                                    y: -5,
                                    boxShadow: `0 0 20px ${skill.color}40`,
                                    transition: { duration: 0.2 }
                                }}
                                className={`
                  relative p-6 rounded-xl transition-all duration-300 flex flex-col items-center justify-center gap-4 border cursor-pointer group
                  ${isActive
                                        ? 'bg-white shadow-xl border-gray-100 scale-105'
                                        : 'bg-white shadow-sm border-gray-100'
                                    }
                `}
                                style={{
                                    boxShadow: isActive ? `0 0 20px ${skill.color}40` : undefined,
                                    '--skill-color': skill.color
                                }}
                            >
                                <div
                                    className="text-5xl transition-all duration-300"
                                    style={{
                                        color: skill.color
                                    }}
                                >
                                    <Icon />
                                </div>
                                <p
                                    className={`font-medium transition-colors duration-300 ${isActive ? 'text-primary font-bold' : 'text-gray-600'}`}
                                >
                                    {skill.name}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;
