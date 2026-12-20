'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { RiLogoutCircleLine } from 'react-icons/ri';
import { logOut } from '../redux/auth/operations';
import Button from './Button';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store';

const START_YEAR = 2025;

const Footer: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const currentYear = new Date().getFullYear();
  const yearLabel =
    currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : `${START_YEAR}`;

  const handleLogoutClick = async () => {
    await dispatch(logOut());
    router.push('/');
  };

  return (
    <footer className="md:w-[400px] header-container flex justify-between items-center gap-2 p-2 md:px-4 md:py-3 bg-two shadow-custom border-border">
      <Button variant="logout" onClick={handleLogoutClick}>
        <RiLogoutCircleLine className="text-interaction group-hover:text-white w-[20px] h-[20px] md:w-[28px] md:h-[28px] xl:w-[34px] xl:h-[34px]" />
      </Button>

      <a
        href="https://www.linkedin.com/in/maksym-osadchenko"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-transparent hover:border-interaction active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
      >
        <img
          src="/img/logo_dev_2d_transp.png"
          alt="GhostKato"
          className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] object-contain group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.85)] transition-all duration-200"
        />
        <span className="text-xs sm:text-sm text-white/75 group-hover:text-white transition-colors">
          Developed by{' '}
          <strong className="font-bold text-white">GhostKato</strong> &copy;{' '}
          {yearLabel}
        </span>
      </a>
    </footer>
  );
};

export default Footer;
