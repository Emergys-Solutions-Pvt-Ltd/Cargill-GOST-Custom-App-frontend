import React, { useContext } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { findModule } from '../utils/appHelper';

/** Shell of one ticket module: title + the current page (Landing Page or a ticket's pages). */
const ModuleLayout = () => {
  const { t } = useContext(LanguageContext);
  const location = useLocation();
  // Module routes are literal paths generated from MODULES (e.g. "modules/DAT"), so the id comes from the URL
  const ticketModule = findModule(location.pathname.match(/^\/modules\/([^/]+)/)?.[1]);
  const moduleName = t(ticketModule.nameKey, ticketModule.name);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{moduleName}</h1>
        <p className="page-subtitle">{t('moduleSubtitle', 'Search tickets and review their details, payments and history (read only).')}</p>
      </div>
      <div className="glass" style={{ padding: '1.25rem' }}>
        <Outlet context={{ ticketModule, moduleName }} />
      </div>
    </div>
  );
};

export default ModuleLayout;
