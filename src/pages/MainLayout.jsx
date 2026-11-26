import React from 'react';
import { Outlet } from 'react-router-dom';

/** Shared layout for the signed-in pages; renders the matched child route. */
const MainLayout = () => <Outlet />;

export default MainLayout;
