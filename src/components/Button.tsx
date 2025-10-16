import React from 'react';
interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> { children: React.ReactNode; }
const Button: React.FC<Props> = ({ children, ...p }) => (<button {...p} className='w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md'>{children}</button>);
export default Button;