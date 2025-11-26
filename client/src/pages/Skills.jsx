import { FaJs, FaJava, FaReact, FaHtml5, FaCss3, FaBootstrap, FaNodeJs, FaGitAlt, FaGithub, FaAws, FaPaypal, FaCode } from 'react-icons/fa';
import { SiTypescript, SiC, SiTailwindcss, SiRedux, SiMongodb, SiExpress, SiMysql, SiFirebase, SiJsonwebtokens, SiGooglecloud, SiVercel, SiNetlify, SiRender, SiFigma, SiAdobe, SiCanva, SiRazorpay } from 'react-icons/si';
import { motion } from 'framer-motion';

const SkillSection = ({ title, skills, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="mb-12"
    >
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-6 border-l-4 border-purple-500 pl-4 uppercase tracking-wider">{title}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {skills.map((skill, index) => (
                <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(168, 85, 247, 0.1)" }}
                    className="flex flex-col items-center justify-center p-4 bg-black/40 border border-white/10 rounded-lg hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300 cursor-default group"
                >
                    <skill.icon className={`text-3xl mb-2 ${skill.color} group-hover:animate-bounce`} />
                    <span className="text-sm font-medium text-gray-400 group-hover:text-white text-center">{skill.name}</span>
                </motion.div>
            ))}
        </div>
    </motion.div>
);

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            skills: [
                { name: 'JavaScript', icon: FaJs, color: 'text-yellow-400' },
                { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-500' },
                { name: 'Java', icon: FaJava, color: 'text-red-500' },
                { name: 'C', icon: SiC, color: 'text-blue-600' },
            ]
        },
        {
            title: "Frontend",
            skills: [
                { name: 'React', icon: FaReact, color: 'text-cyan-400' },
                { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
                { name: 'CSS3', icon: FaCss3, color: 'text-blue-500' },
                { name: 'Bootstrap', icon: FaBootstrap, color: 'text-purple-500' },
                { name: 'Tailwind', icon: SiTailwindcss, color: 'text-cyan-400' },
                { name: 'Redux', icon: SiRedux, color: 'text-purple-600' },
                { name: 'EJS', icon: FaJs, color: 'text-yellow-600' },
                { name: 'Handlebars', icon: FaCode, color: 'text-orange-400' },
            ]
        },
        {
            title: "Backend",
            skills: [
                { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
                { name: 'MongoDB', icon: SiMongodb, color: 'text-green-400' },
                { name: 'Express.js', icon: SiExpress, color: 'text-white' },
                { name: 'SQL', icon: SiMysql, color: 'text-blue-400' },
            ]
        },
        {
            title: "Libraries & Tools",
            skills: [
                { name: 'Git', icon: FaGitAlt, color: 'text-orange-500' },
                { name: 'GitHub', icon: FaGithub, color: 'text-white' },
                { name: 'Cloudinary', icon: FaJs, color: 'text-blue-400' },
                { name: 'JWT', icon: SiJsonwebtokens, color: 'text-pink-500' },
                { name: 'Firebase', icon: SiFirebase, color: 'text-yellow-500' },
                { name: 'Nodemailer', icon: FaNodeJs, color: 'text-green-300' },
            ]
        },
        {
            title: "Deployment",
            skills: [
                { name: 'AWS', icon: FaAws, color: 'text-orange-400' },
                { name: 'Google Cloud', icon: SiGooglecloud, color: 'text-blue-500' },
                { name: 'Vercel', icon: SiVercel, color: 'text-white' },
                { name: 'Netlify', icon: SiNetlify, color: 'text-cyan-400' },
                { name: 'Render', icon: SiRender, color: 'text-white' },
            ]
        },
        {
            title: "Design",
            skills: [
                { name: 'Figma', icon: SiFigma, color: 'text-purple-400' },
                { name: 'Adobe', icon: SiAdobe, color: 'text-red-500' },
                { name: 'Canva', icon: SiCanva, color: 'text-blue-400' },
                { name: 'CapCut', icon: FaJs, color: 'text-white' },
            ]
        },
        {
            title: "Payment Gateways",
            skills: [
                { name: 'Razorpay', icon: SiRazorpay, color: 'text-blue-600' },
                { name: 'PayPal', icon: FaPaypal, color: 'text-blue-700' },
            ]
        }
    ];

    return (
        <div className="min-h-screen pt-24 px-4 pb-12 anime-bg">
            <div className="max-w-6xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 inline-block w-full"
                >
                    Technical Arsenal
                </motion.h1>

                {skillCategories.map((category, index) => (
                    <SkillSection key={category.title} title={category.title} skills={category.skills} delay={index * 0.1} />
                ))}

                <div className="text-center mt-16 text-xs text-gray-600">
                    Made with <span className="text-red-500 animate-pulse">♥</span> by Aifa Sana Uk © 2025
                </div>
            </div>
        </div>
    );
};

export default Skills;
