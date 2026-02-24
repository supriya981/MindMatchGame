import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { Users, AlertCircle, CheckCircle2, Trash2, PieChart, ArrowUpRight } from 'lucide-react';

const AdminPanel = () => {
    const [farmers, setFarmers] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [stats, setStats] = useState({ totalFarmers: 0, totalComplaints: 0, resolved: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);

        // Fetch Farmers
        const { data: farmerData } = await supabase.from('farmers').select('*');
        if (farmerData) setFarmers(farmerData);

        // Fetch Complaints
        const { data: complaintData } = await supabase.from('complaints').select('*, farmers(name)');
        if (complaintData) {
            setComplaints(complaintData);
            setStats({
                totalFarmers: farmerData?.length || 0,
                totalComplaints: complaintData.length,
                resolved: complaintData.filter(c => c.status === 'Resolved').length
            });
        }

        setLoading(false);
    };

    const updateStatus = async (id, newStatus) => {
        const { error } = await supabase
            .from('complaints')
            .update({ status: newStatus })
            .eq('id', id);

        if (error) alert(error.message);
        else fetchData();
    };

    const deleteComplaint = async (id) => {
        if (!window.confirm('Are you sure you want to delete this complaint?')) return;
        const { error } = await supabase.from('complaints').delete().eq('id', id);
        if (error) alert(error.message);
        else fetchData();
    };

    if (loading) return <div className="p-20 text-center">Loading portal...</div>;

    return (
        <div className="bg-slate-50 min-h-screen p-8">
            <div className="container max-w-6xl">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-4xl text-primary-dark">Admin Control Centre</h1>
                        <p className="text-text-muted">Empowering Rural India Through Justice</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-primary/10 flex items-center gap-4">
                            <PieChart className="text-primary" />
                            <div>
                                <p className="text-xs font-bold uppercase text-text-muted">Resolved Rate</p>
                                <p className="text-xl font-bold">{stats.totalComplaints > 0 ? Math.round((stats.resolved / stats.totalComplaints) * 100) : 0}%</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="card bg-primary text-white">
                        <div className="flex justify-between items-start mb-4">
                            <Users size={32} className="opacity-80" />
                            <ArrowUpRight size={20} />
                        </div>
                        <p className="text-3xl font-bold">{stats.totalFarmers}</p>
                        <p className="opacity-80">Total Registered Farmers</p>
                    </div>
                    <div className="card border-l-4 border-pending">
                        <div className="flex justify-between items-start mb-4">
                            <AlertCircle size={32} className="text-pending" />
                        </div>
                        <p className="text-3xl font-bold">{stats.totalComplaints}</p>
                        <p className="text-text-muted">Total Complaints Received</p>
                    </div>
                    <div className="card border-l-4 border-resolved">
                        <div className="flex justify-between items-start mb-4">
                            <CheckCircle2 size={32} className="text-resolved" />
                        </div>
                        <p className="text-3xl font-bold">{stats.resolved}</p>
                        <p className="text-text-muted">Resolved Cases</p>
                    </div>
                </div>

                {/* Complaints Table */}
                <div className="card overflow-x-auto p-0">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-primary/5 text-primary-dark uppercase text-xs font-bold">
                            <tr>
                                <th className="p-4">Farmer</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Complaint</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {complaints.map((c) => (
                                <tr key={c.id} className="border-t hover:bg-slate-50 transition-colors">
                                    <td className="p-4 font-semibold">{c.farmers?.name || 'Unknown'}</td>
                                    <td className="p-4">
                                        <span className="bg-slate-200 text-slate-700 px-2 py-1 rounded text-xs font-bold capitalize">
                                            {c.category}
                                        </span>
                                    </td>
                                    <td className="p-4 max-w-xs">
                                        <p className="font-bold truncate">{c.title}</p>
                                        <p className="text-xs text-text-muted truncate">{c.description}</p>
                                    </td>
                                    <td className="p-4">
                                        <select
                                            value={c.status}
                                            onChange={(e) => updateStatus(c.id, e.target.value)}
                                            className="text-sm p-1 border rounded bg-white font-medium"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="In Review">In Review</option>
                                            <option value="Resolved">Resolved</option>
                                        </select>
                                    </td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => deleteComplaint(c.id)}
                                            className="text-error hover:bg-error/10 p-2 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
