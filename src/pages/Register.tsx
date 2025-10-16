import React, { useState } from 'react'; import { useAppDispatch } from '../app/hooks'; import { register } from '../features/auth/authSlice'; import { ToastContainer, toast } from 'react-toastify'; import Input from '../components/Input'; import Button from '../components/Button'; import { useNavigate } from 'react-router-dom';
const Register: React.FC = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '' }); 
    const d = useAppDispatch(); 
    const n = useNavigate(); 
    const submit = async (e: React.FormEvent) => { 
            e.preventDefault();
            try { 
                await d(register(form)).unwrap(); 
                toast.success('Registered!'); 
                setTimeout(() => n('/'), 1500); 
            } catch (e) { 
                toast.error('Registration failed'); 
            } 
        };
    return (
        <div className='flex justify-center items-center min-h-screen bg-gray-100'>
            <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'>
                <h2 className='text-2xl font-semibold mb-6 text-center'>Create Account</h2>
                <form onSubmit={submit}>
                    <Input label='Name' value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    <Input label='Email' type='email' value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    <Input label='Password' type='password' value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                    <Button type='submit'>Register</Button>
                </form>
                <p className='text-center text-sm mt-4 text-gray-600'>Already have an account?
                    <a href='/' className='text-blue-600 hover:underline'>Login</a>
                </p>
            </div>
            <ToastContainer position='top-right' autoClose={2000} />
        </div>
    );
};
export default Register;