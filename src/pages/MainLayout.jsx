import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/common/Navbar';
import NavigationPanel from '@/components/common/NavigationPanel';

/** Shared layout for the signed-in pages: top navbar, then the left navigation panel around the matched child route. */
const MainLayout = () => (
  <div className="flex min-h-svh flex-col">
    <Navbar />
    <NavigationPanel>
      <Outlet />
    </NavigationPanel>
  </div>
);

export default MainLayout;
