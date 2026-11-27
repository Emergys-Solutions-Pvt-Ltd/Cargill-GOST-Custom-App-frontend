import { useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';
import Badge from '../../components/common/Badge';

const statusBadges = [
  { labelKey: 'statusAssignedForControl', variant: 'info' },
  { labelKey: 'statusAssignedPayment', variant: 'assigned' },
  { labelKey: 'statusAssignedCertif', variant: 'assigned' },
  { labelKey: 'statusRtPendingCoe', variant: 'pending' },
  { labelKey: 'statusPendingExecution', variant: 'pending' },
  { labelKey: 'statusCompleted', variant: 'success' },
  { labelKey: 'statusCanceled', variant: 'error' },
  { labelKey: 'statusRtInError', variant: 'error' },
];

/** Shows every status badge style (opened after Login). */
const StatusBadges = () => {
  const { t } = useContext(LanguageContext);

  return (
    <main className="flex flex-col items-start gap-3 p-6">
      {statusBadges.map(({ labelKey, variant }) => (
        <Badge key={labelKey} variant={variant}>
          {t(labelKey)}
        </Badge>
      ))}
    </main>
  );
};

export default StatusBadges;
