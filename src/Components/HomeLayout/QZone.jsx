import React from 'react';
import swimmingImg from '../../assets/swimming.png'
import playgroundImg from '../../assets/playground.png'
import classImg from '../../assets/class.png'
import bgImg from '../../assets/bg.png'


const QZone = () => {
    return (
        <div className='bg-base-200 px-3 my-10 py-3'>
            <h2 className="text-2xl font-semibold mt-8 mb-5">QZone</h2>

            <div className='flex flex-col gap-8'>
            <img src={swimmingImg} alt="" />
            <img src={playgroundImg} alt="" />
            <img src={classImg} alt="" />
            <img src={bgImg} alt="" />
            </div>
        </div>
    );
};

export default QZone;