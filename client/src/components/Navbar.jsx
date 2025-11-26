import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
    const location = useLocation();
    const links = [
        { name: 'Home', path: '/' },
        { name: 'Skills', path: '/skills' },
        { name: 'Projects', path: '/projects' },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-5 inset-x-0 mx-auto w-fit z-50"
        >
            <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex gap-6 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        to={link.path}
                        className="relative group"
                    >
                        <span className={`text-sm font-bold transition-all duration-300 ${location.pathname === link.path
                            ? 'text-white bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-1.5 rounded-full shadow-lg'
                            : 'text-gray-400 hover:text-white px-2'
                            }`}>
                            {link.name}
                        </span>
                    </Link>
                ))}
            </div>
        </motion.nav>
    );
};

export default Navbar;
