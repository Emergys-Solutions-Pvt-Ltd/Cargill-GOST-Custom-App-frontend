import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/common/Navbar";
import NavigationPanel from "@/components/common/NavigationPanel";
import CopyrightFooter from "@/components/common/CopyrightFooter";
import RequestTabsBar from "@/components/RequestTabsBar";
import { RequestTabsProvider } from "@/context/RequestTabsContext";

/**
 * Shared layout for the signed-in pages: top navbar, then the left navigation panel with the request tabs
 * above the matched child route, and the copyright footer at the bottom of the content area.
 */
const MainLayout = () => (
  <RequestTabsProvider>
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <NavigationPanel topBar={<RequestTabsBar />}>
        <div className="flex-1">
          <Outlet />
        </div>
      </NavigationPanel>
      <CopyrightFooter className="pb-2.5" />
    </div>
  </RequestTabsProvider>
);

export default MainLayout;
