import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { useLabel } from '../utils/appHelper';

/**
 * One section table of a ticket (columns from src/config/modules.js, values from line.data).
 * Rows keep the CBS GO highlight (data.highlight: yellow | green | cream). When onRowClick is given,
 * a row opens its pop-up (Authorizations Sales Outstanding, Pending Payment).
 */
const SectionTable = ({ columns, rows, onRowClick, onOpenAttachment }) => {
  const { t } = useContext(LanguageContext);
  const label = useLabel();

  if (!rows?.length) {
    return <div className="gost-empty">{t('noRecords', 'No records to display.')}</div>;
  }

  const cell = (row, column) => {
    const value = row.data?.[column.key];
    if (column.type === 'check') {
      return <input type="checkbox" checked={!!value} disabled aria-label={label(column)} />;
    }
    if (column.type === 'attachment' && value) {
      return (
        <button type="button" className="gost-link" onClick={(e) => { e.stopPropagation(); onOpenAttachment?.(value); }}>
          {value}
        </button>
      );
    }
    return value ?? '';
  };

  return (
    <div className="table-container">
      <table className="gost-table">
        <thead>
          <tr>
            {columns.map((column) => <th key={column.key}>{label(column)}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className={`${row.data?.highlight ? `row-${row.data.highlight}` : ''} ${onRowClick ? 'row-clickable' : ''}`}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              onKeyDown={onRowClick ? (e) => e.key === 'Enter' && onRowClick(row) : undefined}
            >
              {columns.map((column, i) => (
                <td key={column.key} className={i === 0 && onRowClick ? 'gost-link-cell' : undefined}>{cell(row, column)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SectionTable;
