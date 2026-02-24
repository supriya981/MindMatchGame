import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Globe, User, LogOut } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { user, profile, signOut } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('i18nextLng', lng);
    };

    const handleLogout = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <nav className="glass sticky top-0 z-50 py-4 shadow-sm">
            <div className="container flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    <span className="bg-primary text-white p-1 rounded">🌾</span>
                    MindMatch Kisan
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="font-medium hover:text-primary">{t('nav.home')}</Link>
                    <a href="#schemes" className="font-medium hover:text-primary">{t('nav.schemes')}</a>
                    <Link to="/complaints" className="font-medium hover:text-primary">{t('nav.complaints')}</Link>

                    <div className="flex items-center gap-2 border-l pl-4">
                        <Globe size={18} className="text-secondary" />
                        <select
                            onChange={(e) => changeLanguage(e.target.value)}
                            value={i18n.language}
                            className="bg-transparent border-none outline-none font-medium cursor-pointer"
                        >
                            <option value="en">English</option>
                            <option value="hi">हिंदी</option>
                            <option value="mr">मराठी</option>
                        </select>
                    </div>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/dashboard" className="flex items-center gap-1 font-semibold text-primary">
                                <User size={18} />
                                {profile?.name || t('nav.dashboard')}
                            </Link>
                            <button onClick={handleLogout} className="text-error hover:opacity-80">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="font-medium">{t('nav.login')}</Link>
                            <Link to="/register" className="btn btn-primary">{t('nav.register')}</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t mt-4 p-4 flex flex-col gap-4 animate-fade-in">
                    <Link to="/" onClick={() => setIsMenuOpen(false)}>{t('nav.home')}</Link>
                    <a href="#schemes" onClick={() => setIsMenuOpen(false)}>{t('nav.schemes')}</a>
                    <Link to="/complaints" onClick={() => setIsMenuOpen(false)}>{t('nav.complaints')}</Link>
                    <div className="flex flex-col gap-2 pt-2 border-t">
                        <span className="text-sm font-semibold text-text-muted">{t('nav.admin')}</span>
                        <div className="flex gap-4">
                            <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'font-bold underline' : ''}>EN</button>
                            <button onClick={() => changeLanguage('hi')} className={i18n.language === 'hi' ? 'font-bold underline' : ''}>HI</button>
                            <button onClick={() => changeLanguage('mr')} className={i18n.language === 'mr' ? 'font-bold underline' : ''}>MR</button>
                        </div>
                    </div>
                    {user ? (
                        <Link to="/dashboard" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                            {profile?.name || t('nav.dashboard')}
                        </Link>
                    ) : (
                        <Link to="/login" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>{t('nav.login')}</Link>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
