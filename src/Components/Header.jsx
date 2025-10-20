import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex flex-col my-5 space-y-3 items-center'>
            <img className='w-100' src={logo} alt="" />
            <p className='text-accent'>Journalism Without Fear or Favour</p>
            
            <p className='font-semibold text-accent'>{format(new Date(), 'EEEE , MMMM MM , yyyy')}</p>
        </div>
    );
};

export default Header;