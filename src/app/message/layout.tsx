'use client';
import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { useScreenSizeContext } from '../../contexts/screenSizeContext';
import { usePathname, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn, selectIsRefreshing } from '@/redux/auth/selectors';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { screenSize } = useScreenSizeContext();
  const pathname = usePathname();
  const router = useRouter();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const isRefreshing = useSelector(selectIsRefreshing);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && !isRefreshing && !isLoggedIn) {
      router.replace('/');
    }
  }, [isHydrated, isRefreshing, isLoggedIn, router]);

  const isMobile = screenSize === 'mobil';
  const isMessagePage = pathname === '/message';
  const isMessageDetailPage = pathname.startsWith('/message/');

  if (!isHydrated || isRefreshing || !isLoggedIn) return null;

  return (
    <div className="message-layout">
      {isMobile ? (
        <>
          {isMessagePage && <Sidebar />}
          {isMessageDetailPage && children}
        </>
      ) : (
        <>
          <Sidebar />
          {children}
        </>
      )}
    </div>
  );
};

export default Layout;
