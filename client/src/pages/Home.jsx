import { FaGithub, FaLinkedin, FaWhatsapp, FaPhone, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Home = () => {
    const typewriterVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.8 } }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 relative overflow-hidden anime-bg">
            {/* Vibrant Anime Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full mix-blend-screen"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: Math.random() * window.innerHeight,
                            scale: Math.random() * 0.5 + 0.5,
                            opacity: 0
                        }}
                        animate={{
                            y: [null, Math.random() * -100],
                            opacity: [0, 0.8, 0],
                            scale: [0.5, 1.2, 0.5],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 2
                        }}
                        style={{
                            width: Math.random() * 6 + 2 + 'px',
                            height: Math.random() * 6 + 2 + 'px',
                            backgroundColor: ['#ff00cc', '#3333ff', '#00ffcc', '#ffff00'][Math.floor(Math.random() * 4)],
                            boxShadow: `0 0 ${Math.random() * 10 + 5}px currentColor`
                        }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-10 relative z-10"
            >
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl mx-auto group relative">
                    <img
                        src="/profile.jpg"
                        alt="Aifa Sana Uk"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
            </motion.div>

            <div className="relative z-10">
                <motion.h1
                    initial="hidden"
                    animate="visible"
                    variants={typewriterVariants}
                    className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
                >
                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">Aifa Sana Uk</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5, duration: 0.8 }}
                >
                    <p className="max-w-2xl text-2xl md:text-3xl text-gray-200 mb-2 font-light">
                        I'm a <span className="font-bold text-cyan-400">Full Stack Developer</span>
                    </p>
                    <p className="text-gray-400 text-sm tracking-widest uppercase mb-10">
                        Building Digital Dreams with Code
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.0 }}
                    className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12"
                >
                    <a
                        href="/resume.jpg"
                        download="Aifa_Sana_Uk_Resume.jpg"
                        className="px-8 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold rounded-full hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 flex items-center gap-2 border border-white/10"
                    >
                        <span>Download Resume</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                    </a>

                    <div className="flex gap-6 text-3xl">
                        {[
                            { icon: FaGithub, href: "https://github.com/AifaSanaUK", color: "hover:text-purple-400" },
                            { icon: FaLinkedin, href: "https://www.linkedin.com/in/aifa-sana-uk-b48532309", color: "hover:text-blue-400" },
                            { icon: FaWhatsapp, href: "https://wa.me/919745307450", color: "hover:text-green-400" }
                        ].map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2, rotate: 10 }}
                                className={`text-gray-400 transition-colors ${social.color}`}
                            >
                                <social.icon />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.2 }}
                    className="flex flex-col items-center gap-3 text-sm text-gray-400 bg-black/40 p-6 rounded-2xl border border-white/10 backdrop-blur-md hover:border-purple-500/50 transition-colors duration-300 shadow-xl"
                >
                    <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 font-bold mb-2 uppercase tracking-widest">Contact Info</h3>
                    <a href="mailto:aifasanaauk@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors group">
                        <FaEnvelope className="text-purple-500 group-hover:scale-110 transition-transform" /> aifasanaauk@gmail.com
                    </a>
                    <a href="tel:9745307450" className="flex items-center gap-2 hover:text-white transition-colors group">
                        <FaPhone className="text-pink-500 group-hover:scale-110 transition-transform" /> 9745307450
                    </a>
                    <p className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_10px_#06b6d4]"></span> Kerala, Malappuram
                    </p>
                </motion.div>
            </div>

            <div className="absolute bottom-4 text-xs text-gray-600">
                Made with <span className="text-red-500 animate-pulse">♥</span> by Aifa Sana Uk © 2025
            </div>
        </div>
    );
};

export default Home;
