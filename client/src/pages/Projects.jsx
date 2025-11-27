import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
    const projects = [
        {
            _id: '1',
            title: 'Netflix Clone',
            description: 'A responsive Netflix clone built with HTML, CSS, Bootstrap, and JavaScript. Features include a dynamic landing page, movie browsing interface, and responsive design for all devices.',
            imageUrl: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=600&h=400&fit=crop',
            tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '2',
            title: 'BookWagon - Book Selling Platform',
            description: 'Full-stack e-commerce platform for selling books. Built with MERN stack featuring user authentication, shopping cart, inventory management, and admin dashboard.',
            imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=400&fit=crop',
            tags: ['React', 'Node.js', 'MongoDB', 'Express.js'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '3',
            title: 'OLX Clone',
            description: 'A classified ads platform clone with Redux state management. Features include product listings, user authentication, search functionality, and real-time updates.',
            imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
            tags: ['React', 'Redux', 'JavaScript'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '4',
            title: 'Netflix with TMDB API',
            description: 'Modern Netflix-inspired movie browsing app using React and Redux. Integrates with TMDB API to fetch real-time movie and TV show data with dynamic content rendering.',
            imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=400&fit=crop',
            tags: ['React', 'Redux', 'TMDB API'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '5',
            title: 'User Management System',
            description: 'Comprehensive user management application with CRUD operations. Built with Node.js, MongoDB, and JavaScript featuring authentication, role-based access, and admin controls.',
            imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop',
            tags: ['JavaScript', 'Node.js', 'MongoDB'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '6',
            title: 'ToDo App',
            description: 'A clean and intuitive task management application built with React and JavaScript. Features include task creation, editing, deletion, and status tracking with a modern UI.',
            imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop',
            tags: ['React', 'JavaScript'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '7',
            title: 'Weather App',
            description: 'Real-time weather application that provides current weather conditions, forecasts, and location-based weather data using weather APIs with a beautiful, responsive interface.',
            imageUrl: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop',
            tags: ['JavaScript', 'API', 'HTML', 'CSS'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '8',
            title: 'Calculator App',
            description: 'A fully functional calculator application with a sleek design. Supports basic arithmetic operations, memory functions, and keyboard input for enhanced usability.',
            imageUrl: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600&h=400&fit=crop',
            tags: ['JavaScript', 'HTML', 'CSS'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '9',
            title: 'Alarm Clock',
            description: 'Digital alarm clock application with multiple alarm settings, snooze functionality, and customizable alarm tones. Features a modern UI with time zone support.',
            imageUrl: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&h=400&fit=crop',
            tags: ['JavaScript', 'HTML', 'CSS'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '10',
            title: 'Reddit Clone',
            description: 'A Reddit-inspired social platform with post creation, voting system, comments, and user profiles. Built with modern web technologies and real-time updates.',
            imageUrl: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=600&h=400&fit=crop',
            tags: ['React', 'Node.js', 'MongoDB'],
            link: '#',
            githubLink: '#'
        },
        {
            _id: '11',
            title: 'YouTube Clone',
            description: 'Video sharing platform clone with video upload, playback, search functionality, and user subscriptions. Features responsive design and video recommendations.',
            imageUrl: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop',
            tags: ['React', 'Node.js', 'MongoDB'],
            link: '#',
            githubLink: '#'
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen pt-24 px-4 pb-12 anime-bg">
            <div className="max-w-7xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-5xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"
                >
                    My Projects
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-center text-gray-400 mb-12 text-sm tracking-widest uppercase"
                >
                    Building Solutions, One Project at a Time
                </motion.p>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project._id}
                            variants={item}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group relative bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 shadow-xl hover:shadow-purple-500/20"
                        >
                            <div className="aspect-video overflow-hidden bg-gradient-to-br from-pink-500/10 to-purple-500/10">
                                <img
                                    src={project.imageUrl}
                                    alt={project.title}
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-purple-400 transition-all">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-3 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs px-3 py-1 bg-gradient-to-r from-pink-500/10 to-purple-500/10 text-purple-300 border border-purple-500/30 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="text-center mt-16 text-xs text-gray-600">
                    Made with <span className="text-red-500 animate-pulse">♥</span> by Aifa Sana Uk © 2025
                </div>
            </div>
        </div>
    );
};

export default Projects;
