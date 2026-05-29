'use client';

import { PaymentStatus } from '@/types';

const config: Record<PaymentStatus, { label: string; cls: string }> = {
  paid: { label: 'PAID', cls: 'badge-paid' },
  pending: { label: 'PENDING', cls: 'badge-pending' },
  partial: { label: 'PARTIAL', cls: 'badge-partial' },
};

export default function Badge({ status }: { status: PaymentStatus }) {
  const { label, cls } = config[status];
  return <span className={`status-badge ${cls}`}>{label}</span>;
}
