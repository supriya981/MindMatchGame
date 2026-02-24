import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../utils/supabase';
import { useTranslation } from 'react-i18next';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;
            navigate('/dashboard');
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
                    <h2 className="text-3xl font-bold text-primary-dark">{t('nav.login')}</h2>
                    <p className="text-text-muted mt-2">Welcome back to Farmers' Rights Portal</p>
                </div>

                {error && (
                    <div className="bg-error/10 border border-error text-error p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-text-muted" size={20} />
                        <input
                            type="email"
                            placeholder="Email"
                            required
                            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-text-muted" size={20} />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn btn-primary py-4 text-lg mt-4 disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : t('nav.login')}
                    </button>
                </form>

                <p className="text-center mt-6 text-text-muted">
                    Don't have an account? <Link to="/register" className="text-primary font-bold">Create Account</Link>
                </p>

                <div className="mt-8 pt-6 border-t border-primary/10 text-center">
                    <Link to="/admin/login" className="text-xs uppercase tracking-widest text-text-muted hover:text-primary transition-colors">
                        Government Official Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
