const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Message = require('../models/Message');

// Get all projects
router.get('/projects', async (req, res) => {
    try {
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
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Post a contact message
router.post('/contact', async (req, res) => {
    const message = new Message({
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    });

    try {
        const newMessage = await message.save();
        res.status(201).json(newMessage);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
