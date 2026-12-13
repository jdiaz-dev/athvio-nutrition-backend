import { User } from 'src/modules/auth/users/infrastructure/out/user.schema';
import { Professional } from 'src/modules/professionals/professionals/infrastructure/out/professional.schema';

export interface CreateProfessional {
  uuid: string;
  user: string;
  company: string;
  isTrialPeriod: boolean;
}

export type ProfessionalUser = Pick<Professional, '_id' | 'uuid'> & { user: User };
