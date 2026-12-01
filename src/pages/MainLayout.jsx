import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/common/Navbar";
import NavigationPanel from "@/components/common/NavigationPanel";
import CopyrightFooter from "@/components/common/CopyrightFooter";

/**
 * Shared layout for the signed-in pages: top navbar, then the left navigation panel around the matched child route,
 * with the copyright footer at the bottom of the content area.
 */
const MainLayout = () => (
  <div className="flex min-h-svh flex-col">
    <Navbar />
    <NavigationPanel>
      <div className="flex-1">
        <Outlet />
      </div>
    </NavigationPanel>
    <CopyrightFooter className="pb-2.5" />
  </div>
);

export default MainLayout;
