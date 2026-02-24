import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const SchemeCard = ({ title, description, icon: Icon, image, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="card flex flex-col h-full group"
        >
            <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-lg text-primary">
                    <Icon size={24} />
                </div>
            </div>

            <h3 className="text-xl mb-3 text-primary-dark">{title}</h3>
            <p className="text-text-muted mb-6 flex-grow">{description}</p>

            <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                Learn More
                <ExternalLink size={16} />
            </button>
        </motion.div>
    );
};

export default SchemeCard;
