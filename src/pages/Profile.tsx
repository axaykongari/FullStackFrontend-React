import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { ToastContainer, toast } from 'react-toastify';

const Profile: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        // fetch user basic info from /users/me if you have endpoint; else read from local state
        (async () => {
            try {
                const res = await api.get('/users/me');
                setUser(res.data);
            } catch { }
        })();
    }, []);

    const upload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return toast.error('Select file');
        const fd = new FormData();
        fd.append('image', file);
        try {
            const res = await api.post('/users/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
            toast.success('Uploaded');
            setUser(prev => ({ ...prev, image: res.data.image }));
        } catch (err: any) {
            toast.error(err?.response?.data?.message || 'Upload failed');
        }
    };

    return (
        <div>
            <h2>Profile</h2>
            {user?.image && <img src={'http://localhost:5000' + user.image} alt="profile" className="w-32 h-32 object-cover rounded-full" />}
            <form onSubmit={upload} className="mt-4">
                <input type="file" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} />
                <button className="bg-blue-600 text-white px-3 py-1 mt-2">Upload</button>
            </form>
            <ToastContainer />
        </div>
    );
};

export default Profile;
