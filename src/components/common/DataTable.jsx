import { useContext } from 'react';
import { cn } from '@/lib/utils';
import { LanguageContext } from '@/context/LanguageContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { KeyboardArrowDownIcon, KeyboardArrowUpIcon, UnfoldMoreIcon } from '@/components/icons';
// TODO: swap for the shared Button component once it is available
import { Button } from '@/components/ui/button';
import { useSortedRows } from '@/hooks/useSortedRows';
import Typography from './Typography';
import Pagination from './Pagination';

const SKELETON_ROW_COUNT = 6;

const isEmptyValue = (value) => value === null || value === undefined || value === '';

const getSortIcon = (isSorted, direction) => {
  if (!isSorted) return UnfoldMoreIcon;
  return direction === 'asc' ? KeyboardArrowUpIcon : KeyboardArrowDownIcon;
};

/**
 * Card-style table that fills the height left in its parent (taller content scrolls inside, header stays visible), sortable headers and the Pagination footer.
 *   columns     [{ key, header, sortable = true, render: (row) => node, className }]
 *               `header` is already-translated text; `render` is optional (default: row[key], or "-")
 *   rows        the current page of data; sorting reorders this page only
 *   rowKey      field that identifies a row (default "id")
 *   loading     shows 6 skeleton placeholder rows instead of the data
 *   sort        optional server-side sort { column, direction, toggle(columnKey) }; when given, rows are shown
 *               in the order received and header clicks call toggle instead of sorting the page locally
 *   pagination  Pagination props (page, limit, totalItems, totalPages, onPageChange, onLimitChange, sizes);
 *               leave it out to hide the footer
 */
const DataTable = ({ columns, rows, rowKey = 'id', loading = false, emptyMessage, sort: serverSort, pagination }) => {
  const { t } = useContext(LanguageContext);
  const { sorted, sort: localSort } = useSortedRows(rows);
  const sort = serverSort ?? localSort;
  const sortedRows = serverSort ? rows : sorted;

  const isEmpty = !loading && sortedRows.length === 0;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      {/* Fills the height left in the parent, up to a max height; taller content scrolls inside while the header row stays visible */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-card *:max-h-full *:min-h-0 *:flex-1 *:overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-card">
            <TableRow className="hover:bg-transparent">
              {columns.map((column) => {
                const isSortable = column.sortable !== false;
                const isSorted = sort.column === column.key;
                const SortIcon = getSortIcon(isSorted, sort.direction);
                return (
                  <TableHead
                    key={column.key}
                    className="h-11 px-3 uppercase"
                    aria-sort={isSorted ? (sort.direction === 'asc' ? 'ascending' : 'descending') : undefined}
                  >
                    {isSortable ? (
                      <Button
                        variant="ghost"
                        className="h-auto gap-1 p-0 uppercase hover:bg-transparent"
                        onClick={() => sort.toggle(column.key)}
                      >
                        <Typography as="span" variant="tableHeading">
                          {column.header}
                        </Typography>
                        <SortIcon className="size-3.5" />
                      </Button>
                    ) : (
                      <Typography as="span" variant="tableHeading">
                        {column.header}
                      </Typography>
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>

          <TableBody aria-busy={loading}>
            {/* While loading, placeholder rows with one pulsing bar per column */}
            {loading &&
              Array.from({ length: SKELETON_ROW_COUNT }, (_, rowIndex) => (
                <TableRow key={rowIndex} className="hover:bg-transparent">
                  {columns.map((column) => (
                    <TableCell key={column.key} className="h-11 px-3">
                      <Skeleton className="h-4 w-full rounded-xs animate-shimmer bg-shimmer" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            {isEmpty && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={columns.length} className="py-10 text-center text-muted-foreground">
                  <Typography as="span" variant="body">
                    {emptyMessage || t('noDataFound')}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              sortedRows?.map((row) => (
                <TableRow key={row[rowKey]}>
                  {columns.map((column) => (
                    <TableCell key={column.key} className={cn('h-11 px-3', column.className)}>
                      {column.render ? column.render(row) : isEmptyValue(row[column.key]) ? '-' : row[column.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      {pagination && <Pagination {...pagination} loading={loading} />}
    </div>
  );
};

export default DataTable;
