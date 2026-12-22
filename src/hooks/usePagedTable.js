import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify/unstyled';
import { LanguageContext } from '@/context/LanguageContext';

const emptyRowPage = { rows: [], totalItems: 0, totalPages: 0 };

/**
 * One table of a ticket, paged by the API. Returns { rows, loading, pagination } for an AccordionSection or DataTable.
 * `fetchRowPage({ ticketId, page, pageSize })` returns { rows, totalItems, totalPages }; define it outside the component
 * so the table is not fetched again on every render.
 */
export const usePagedTable = (fetchRowPage, ticketId) => {
  const { t } = useContext(LanguageContext);
  const [rowPage, setRowPage] = useState(emptyRowPage);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(10);
  const [selectedPage, setSelectedPage] = useState({ ticketId, page: 1 });
  // Another ticket always starts on its first page
  const page = selectedPage.ticketId === ticketId ? selectedPage.page : 1;

  useEffect(() => {
    let isCancelled = false;
    const loadRowPage = async () => {
      setLoading(true);
      try {
        const result = await fetchRowPage({ ticketId, page, pageSize: limit });
        if (!isCancelled) setRowPage(result);
      } catch (error) {
        console.error('Loading table rows failed', error);
        if (isCancelled) return;
        setRowPage(emptyRowPage);
        toast.error(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setLoading(false);
      }
    };
    loadRowPage();
    return () => {
      isCancelled = true;
    };
  }, [fetchRowPage, ticketId, page, limit, t]);

  return {
    rows: rowPage.rows,
    loading,
    pagination: {
      page,
      limit,
      totalItems: rowPage.totalItems,
      totalPages: rowPage.totalPages,
      onPageChange: (newPage) => setSelectedPage({ ticketId, page: newPage }),
      onLimitChange: (size) => {
        setLimit(size);
        setSelectedPage({ ticketId, page: 1 });
      },
    },
  };
};
