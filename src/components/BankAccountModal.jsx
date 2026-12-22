import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify/unstyled';
import { LanguageContext } from '@/context/LanguageContext';
import { useTicketMappers } from '@/hooks/useTicketMappers';
import DataTable from '@/components/common/DataTable';
import Modal from '@/components/common/Modal';

/**
 * Pop-up with a ticket's bank account; mount it to open and load it.
 * `fetchBankAccount({ ticketId })` is the module's API call and `columnList` its [{ labelKey, apiKey }] columns.
 */
const BankAccountModal = ({ ticketId, fetchBankAccount, columnList, onClose }) => {
  const { t } = useContext(LanguageContext);
  const { toColumns } = useTicketMappers();
  const [bankAccounts, setBankAccounts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;
    const loadBankAccount = async () => {
      try {
        const { data } = await fetchBankAccount({ ticketId });
        if (!isCancelled) setBankAccounts([{ id: 1, ...data.bankAccountDetails }]);
      } catch (error) {
        console.error('Loading bank account failed', error);
        if (!isCancelled) toast.error(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    };
    loadBankAccount();
    return () => {
      isCancelled = true;
    };
  }, [ticketId, fetchBankAccount, t]);

  return (
    <Modal open onOpenChange={onClose} title={t('customerBankAccounts')} size="lg" hasCloseFooter>
      <DataTable columns={toColumns(columnList)} rows={bankAccounts} loading={isLoading} />
    </Modal>
  );
};

export default BankAccountModal;
