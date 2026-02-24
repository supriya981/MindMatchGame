import React from 'react';
import { useTranslation } from 'react-i18next';
import SchemeCard from './SchemeCard';
import { TrendingUp, ShieldCheck, Banknote } from 'lucide-react';
import schemesImg from '../assets/schemes.png';

const SchemesSection = () => {
    const { t } = useTranslation();

    const schemes = [
        {
            title: t('schemes.msp'),
            description: t('schemes.msp_desc'),
            icon: TrendingUp,
            image: schemesImg,
        },
        {
            title: t('schemes.fasal_bima'),
            description: t('schemes.fasal_bima_desc'),
            icon: ShieldCheck,
            image: schemesImg,
        },
        {
            title: t('schemes.kisan'),
            description: t('schemes.kisan_desc'),
            icon: Banknote,
            image: schemesImg,
        }
    ];

    return (
        <section id="schemes" className="py-24 bg-beige/30">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl mb-6">{t('schemes.title')}</h2>
                    <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {schemes.map((scheme, index) => (
                        <SchemeCard key={index} {...scheme} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SchemesSection;
