import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.png';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImg}
                    alt="Indian farmers"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 to-transparent"></div>
            </div>

            <div className="container relative z-10 py-20 text-white">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                >
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-sm font-semibold">
                        <ShieldCheck size={18} className="text-accent" />
                        <span>Dedicated to 140 Million Indian Farmers</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl mb-6 leading-tight text-white drop-shadow-md">
                        {t('hero.title')}
                    </h1>

                    <p className="text-xl md:text-2xl mb-10 text-white/90">
                        {t('hero.subtitle')}
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a href="#schemes" className="btn bg-white text-primary px-8 py-4 text-lg">
                            {t('hero.cta_schemes')}
                            <ChevronRight size={20} />
                        </a>
                        <Link to="/complaints" className="btn btn-primary bg-accent hover:bg-accent/90 border-none px-8 py-4 text-lg">
                            {t('hero.cta_complaint')}
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Stats Overlay for desktop */}
            <div className="hidden lg:block absolute bottom-10 right-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="glass p-6 rounded-2xl flex gap-10 shadow-2xl"
                >
                    <div className="text-center">
                        <p className="text-primary-dark font-bold text-2xl">24/7</p>
                        <p className="text-text-muted text-sm font-semibold uppercase tracking-wider">Support</p>
                    </div>
                    <div className="border-l border-primary/20"></div>
                    <div className="text-center">
                        <p className="text-primary-dark font-bold text-2xl">50+</p>
                        <p className="text-text-muted text-sm font-semibold uppercase tracking-wider">Schemes</p>
                    </div>
                    <div className="border-l border-primary/20"></div>
                    <div className="text-center">
                        <p className="text-primary-dark font-bold text-2xl">100%</p>
                        <p className="text-text-muted text-sm font-semibold uppercase tracking-wider">Rights Secure</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
