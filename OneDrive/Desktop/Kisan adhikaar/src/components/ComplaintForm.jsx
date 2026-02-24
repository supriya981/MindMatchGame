import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabase';
import { useTranslation } from 'react-i18next';
import { AlertCircle, CheckCircle, Upload } from 'lucide-react';

const ComplaintForm = ({ onSuccess }) => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'MSP',
    });
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) return alert('You must be logged in to submit a complaint');

        setLoading(true);
        setMessage(null);

        try {
            let image_url = null;

            if (image) {
                const fileExt = image.name.split('.').pop();
                const fileName = `${Math.random()}.${fileExt}`;
                const { data, error: uploadError } = await supabase.storage
                    .from('complaint-images')
                    .upload(fileName, image);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('complaint-images')
                    .getPublicUrl(fileName);

                image_url = publicUrl;
            }

            const { error } = await supabase
                .from('complaints')
                .insert([{
                    farmer_id: user.id,
                    title: formData.title,
                    description: formData.description,
                    category: formData.category,
                    image_url,
                    status: 'Pending'
                }]);

            if (error) throw error;

            setMessage({ type: 'success', text: t('complaint.success') });
            setFormData({ title: '', description: '', category: 'MSP' });
            setImage(null);
            if (onSuccess) onSuccess();
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card max-w-2xl mx-auto">
            <h2 className="text-2xl mb-2">{t('complaint.title')}</h2>
            <p className="text-text-muted mb-6">{t('complaint.subtitle')}</p>

            {message && (
                <div className={`p-4 rounded-xl mb-6 flex items-center gap-3 ${message.type === 'success' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                    {message.type === 'success' ? <CheckCircle /> : <AlertCircle />}
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold mb-2">{t('complaint.fields.title')}</label>
                    <input
                        type="text"
                        required
                        className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-primary"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-2">{t('complaint.fields.category')}</label>
                    <select
                        className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-primary"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                        <option value="MSP">{t('complaint.categories.msp')}</option>
                        <option value="Insurance">{t('complaint.categories.insurance')}</option>
                        <option value="Subsidy">{t('complaint.categories.subsidy')}</option>
                        <option value="Legal">{t('complaint.categories.legal')}</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-2">{t('complaint.fields.description')}</label>
                    <textarea
                        rows="4"
                        required
                        className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-primary"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-2">{t('complaint.fields.image')}</label>
                    <div className="border-2 border-dashed border-primary/20 rounded-xl p-6 text-center hover:bg-primary/5 transition-colors cursor-pointer relative">
                        <Upload className="mx-auto text-primary mb-2" />
                        <p className="text-sm text-text-muted">Click to upload or drag and drop</p>
                        <input
                            type="file"
                            accept="image/*"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={(e) => setImage(e.target.files[0])}
                        />
                        {image && <p className="mt-2 text-primary font-bold text-sm">Selected: {image.name}</p>}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn btn-primary py-4 text-lg disabled:opacity-50"
                >
                    {loading ? 'Submitting...' : t('complaint.submit')}
                </button>
            </form>
        </div>
    );
};

export default ComplaintForm;
