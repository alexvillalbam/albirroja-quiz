import React from 'react';
import apfLogo from './assets/apf.png';

const Welcome = ({ onStart }) => {
  return (
    <div className='flex flex-col items-center gap-6 text-center sm:gap-8'>
      <img src={apfLogo} className='w-[200px] sm:w-[300px]' />

      <h1 className='text-2xl font-bold text-gray-800 sm:text-4xl'>
        Cuanto sabes de la Albirroja?
      </h1>

      <span className='text-lg font-semibold text-blue-700 sm:text-3xl'>
        Veamos si sos un verdadero fanatico!
      </span>

      <button
        onClick={onStart}
        className='w-1/2 rounded-full bg-black px-4 py-2 text-sm text-white hover:opacity-80 sm:w-1/2 sm:text-lg'>
        Empecemos
      </button>
    </div>
  );
};

export default Welcome;
