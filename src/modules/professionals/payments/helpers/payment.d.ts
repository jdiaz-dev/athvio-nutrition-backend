import { Payment } from 'src/modules/professionals/payments/infrastructure/out/payment.schema';

export type PaymentWithStatus = Pick<Payment, 'uuid' | 'status' | 'external_id'>;
