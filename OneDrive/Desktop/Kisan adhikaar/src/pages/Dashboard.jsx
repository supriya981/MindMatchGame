import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabase';
import { useTranslation } from 'react-i18next';
import { Clock, CheckCircle2, AlertCircle, Edit, FileText } from 'lucide-react';
import ComplaintForm from '../components/ComplaintForm';

const Dashboard = () => {
    const { t } = useTranslation();
    const { user, profile } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const fetchComplaints = async () => {
        if (!user) return;
        const { data, error } = await supabase
            .from('complaints')
            .select('*')
            .eq('farmer_id', user.id)
            .order('created_at', { ascending: false });

        if (data) setComplaints(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchComplaints();
    }, [user]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-pending/10 text-pending border-pending/20';
            case 'In Review': return 'bg-in-review/10 text-in-review border-in-review/20';
            case 'Resolved': return 'bg-resolved/10 text-resolved border-resolved/20';
            default: return 'bg-text-muted/10 text-text-muted';
        }
    };

    return (
        <div className="py-12 bg-beige/10 min-h-screen">
            <div className="container">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl mb-2">{t('dashboard.welcome', { name: profile?.name })}</h1>
                        <p className="text-text-muted">{profile?.village}, {profile?.district}</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="btn btn-outline gap-2 bg-white">
                            <Edit size={18} />
                            {t('dashboard.edit_profile')}
                        </button>
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="btn btn-primary"
                        >
                            {showForm ? 'View Complaints' : t('hero.cta_complaint')}
                        </button>
                    </div>
                </div>

                {showForm ? (
                    <ComplaintForm onSuccess={() => {
                        setShowForm(false);
                        fetchComplaints();
                    }} />
                ) : (
                    <div className="grid gap-6">
                        <div className="flex items-center gap-2 mb-2">
                            <FileText className="text-primary" />
                            <h2 className="text-xl font-bold">{t('dashboard.my_complaints')}</h2>
                        </div>

                        {loading ? (
                            <div className="text-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                            </div>
                        ) : complaints.length > 0 ? (
                            complaints.map((c) => (
                                <div key={c.id} className="card flex flex-col md:flex-row gap-6 items-start">
                                    <div className="flex-grow">
                                        <div className="flex flex-wrap items-center gap-3 mb-3">
                                            <span className={`px-4 py-1 rounded-full text-sm font-bold border ${getStatusColor(c.status)}`}>
                                                {c.status}
                                            </span>
                                            <span className="text-sm text-text-muted font-medium">
                                                {new Date(c.created_at).toLocaleDateString()}
                                            </span>
                                            <span className="bg-primary/5 text-primary px-3 py-1 rounded-lg text-sm font-bold">
                                                {c.category}
                                            </span>
                                        </div>
                                        <h3 className="text-xl mb-2 text-primary-dark">{c.title}</h3>
                                        <p className="text-text-muted line-clamp-2">{c.description}</p>
                                    </div>

                                    {c.image_url && (
                                        <div className="w-full md:w-32 h-24 rounded-lg overflow-hidden border">
                                            <img src={c.image_url} alt="Proof" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="card text-center py-20 bg-white">
                                <AlertCircle className="mx-auto text-text-muted mb-4" size={48} />
                                <p className="text-xl text-text-muted">{t('dashboard.no_complaints')}</p>
                                <button
                                    onClick={() => setShowForm(true)}
                                    className="mt-6 text-primary font-bold underline"
                                >
                                    Submit your first complaint
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
