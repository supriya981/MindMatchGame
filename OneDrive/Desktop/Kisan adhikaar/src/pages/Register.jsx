import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../utils/supabase';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, User, Phone, MapPin } from 'lucide-react';

const Register = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        village: '',
        district: '',
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // 1. Sign up user in Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
            });

            if (authError) throw authError;

            // 2. Create profile in 'farmers' table
            const { error: profileError } = await supabase
                .from('farmers')
                .insert([{
                    id: authData.user.id,
                    name: formData.name,
                    phone: formData.phone,
                    email: formData.email,
                    village: formData.village,
                    district: formData.district,
                }]);

            if (profileError) throw profileError;

            alert('Registration successful! Please check your email for verification.');
            navigate('/login');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-beige/20 py-12 px-4">
            <div className="max-w-md w-full glass p-8 rounded-2xl shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-primary-dark">{t('nav.register')}</h2>
                    <p className="text-text-muted mt-2">Join our community of empowered farmers</p>
                </div>

                {error && (
                    <div className="bg-error/10 border border-error text-error p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-text-muted" size={20} />
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            required
                            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-text-muted" size={20} />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                required
                                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3 text-text-muted" size={20} />
                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone"
                                required
                                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 text-text-muted" size={20} />
                            <input
                                type="text"
                                name="village"
                                placeholder="Village"
                                required
                                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 text-text-muted" size={20} />
                            <input
                                type="text"
                                name="district"
                                placeholder="District"
                                required
                                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-text-muted" size={20} />
                        <input
                            type="password"
                            name="password"
                            placeholder="Strong Password"
                            required
                            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn btn-primary py-4 text-lg mt-4 disabled:opacity-50"
                    >
                        {loading ? 'Creating Account...' : t('nav.register')}
                    </button>
                </form>

                <p className="text-center mt-6 text-text-muted">
                    Already have an account? <Link to="/login" className="text-primary font-bold">Log In</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
