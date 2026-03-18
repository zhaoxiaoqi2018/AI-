import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: '资源目录', href: '/catalog' },
  { name: '社群', href: '/community' },
  { name: '知识库', href: '/docs' },
  { name: '关于', href: '/about' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-surface-bright/60 backdrop-blur-xl py-3 shadow-lg" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-[1920px] mx-auto px-6 md:px-10 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-primary font-headline">
            Neural Curator
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location.pathname === link.href ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface/70"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-xl group focus-within:ring-1 focus-within:ring-primary/50 transition-all">
            <Search className="w-4 h-4 text-on-surface-variant group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="搜索档案库..." 
              className="bg-transparent border-none focus:ring-0 text-sm w-48 text-on-surface placeholder:text-on-surface-variant/50 ml-2"
            />
          </div>
          
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
            <User className="w-6 h-6" />
          </button>
          
          <button className="hidden sm:block bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-xl font-bold text-sm tracking-tight hover:shadow-[0_0_20px_rgba(182,196,255,0.3)] transition-all active:scale-95">
            加入精英计划
          </button>

          <button 
            className="md:hidden p-2 text-on-surface-variant"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface-container-high border-t border-white/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-on-surface/70 hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
              <button className="w-full bg-primary text-on-primary py-3 rounded-xl font-bold mt-4">
                加入精英计划
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
