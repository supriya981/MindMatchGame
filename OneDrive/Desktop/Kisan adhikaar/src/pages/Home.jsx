import React from 'react';
import Hero from '../components/Hero';
import SchemesSection from '../components/SchemesSection';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Shield, HelpCircle } from 'lucide-react';
import complaintIcon from '../assets/complaint.png';

const Home = () => {
    const { t } = useTranslation();

    return (
        <main>
            <Hero />

            <SchemesSection />

            {/* About Section */}
            <section className="py-24 bg-white">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <img
                                src={complaintIcon}
                                alt="Justice for Farmers"
                                className="rounded-3xl shadow-2xl w-full"
                            />
                            <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl text-white shadow-xl hidden md:block">
                                <Shield size={40} className="mb-4" />
                                <p className="text-2xl font-bold">100% Secure</p>
                                <p>Rights Protection</p>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-4xl mb-6">Why Farmers' Rights Matter?</h2>
                            <p className="text-lg text-text-muted mb-8 text-justify">
                                Empowering India's agricultural backbone is essential for a sovereign and prosperous nation. Our portal acts as a bridge between the hardworking farmers and the justice they deserve. We facilitate direct communication, grievance redressal, and information flow about schemes that can change lives.
                            </p>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full text-primary h-fit">
                                        <MessageSquare size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl mb-1">Direct Communication</h4>
                                        <p className="text-text-muted">Speak directly with authorities regarding your issues.</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full text-primary h-fit">
                                        <HelpCircle size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl mb-1">Legal Assistance</h4>
                                        <p className="text-text-muted">Get guidance on tenure, land rights, and contract farming.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer-styled CTA */}
            <section className="py-20 bg-primary-dark text-white text-center">
                <div className="container">
                    <h2 className="text-3xl text-white mb-6">Ready to secure your agricultural future?</h2>
                    <div className="flex justify-center gap-6">
                        <button className="btn bg-white text-primary px-10 py-4 font-bold">Get Started Now</button>
                        <button className="btn btn-outline border-white text-white px-10 py-4">Contact Support</button>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
