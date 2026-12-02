import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Modal from '@/components/common/Modal';
import HistoryTimeline from '@/components/common/HistoryTimeline';
import LinkButton from '@/components/common/LinkButton';
import Typography from '@/components/common/Typography';

/** STL billing history pop-up for a ticket; the "STL Billing" link calls `onOpenBillingDetails`. */
const BillingHistoryModal = ({ open, onOpenChange, ticketId, entries, onOpenBillingDetails }) => {
  const { t } = useContext(LanguageContext);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      size="xl"
      title={t('historyTitle', { ticketId })}
      description={
        <>
          <Typography variant="captionRelaxed" className="-mt-2 text-ticket-description">
            {t('stlBillingHistory')}
          </Typography>
          <LinkButton variant="linkLarge" onClick={onOpenBillingDetails}>
            {t('stlBillingLink', { ticketId })}
          </LinkButton>
        </>
      }
      hasCloseFooter
    >
      <HistoryTimeline entries={entries} />
    </Modal>
  );
};

export default BillingHistoryModal;
