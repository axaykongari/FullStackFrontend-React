import React from'react';
interface Props extends React.InputHTMLAttributes<HTMLInputElement>{label:string;}
const Input:React.FC<Props>=({label,...p})=>(<div className='mb-4'><label className='block text-sm font-medium mb-1'>{label}</label><input {...p}className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none'/></div>);
export default Input;