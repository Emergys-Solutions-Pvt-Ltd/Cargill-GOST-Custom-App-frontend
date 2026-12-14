import React, { Suspense } from "react";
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
    <div className="flex h-full flex-col">
      <Navbar />
      <NavigationPanel topBar={<RequestTabsBar />}>
        <div className="flex  flex-col h-full">
          {/* Pages are lazy-loaded; the navbar and navigation stay visible while a page loads */}
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
          <CopyrightFooter className="mt-auto pt-2" />
        </div>
      </NavigationPanel>
      
    </div>
  </RequestTabsProvider>
);

export default MainLayout;
