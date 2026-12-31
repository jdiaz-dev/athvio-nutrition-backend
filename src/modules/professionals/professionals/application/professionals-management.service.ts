import { randomUUIDv7 } from 'node:crypto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { Professional } from 'src/modules/professionals/professionals/infrastructure/out/professional.schema';
import { CreateProfessional, ProfessionalUser } from 'src/modules/professionals/professionals/infrastructure/out/professional.types';
import { ProfessionalsPersistenceService } from 'src/modules/professionals/professionals/infrastructure/out/professionals-persistence.service';
import { ProfessionalMessages } from 'src/modules/professionals/professionals/domain/professional-errors.enum';
import { Types } from 'mongoose';

//
@Injectable()
export class ProfessionalsManagementService {
  constructor(private pps: ProfessionalsPersistenceService) {}

  async createProfessional(createProfessional: Omit<CreateProfessional, 'uuid' | 'isTrialPeriod'>): Promise<Professional> {
    const professional = await this.pps.createProfessional({ uuid: randomUUIDv7(), ...createProfessional, isTrialPeriod: true });
    return professional;
  }
  async getProfessionalByUuid(professional: string, selectors?: Record<string, number>): Promise<ProfessionalUser> {
    const professionalRes = await this.pps.getProfessionalByIdentifier({ uuid: professional }, selectors);
    if (!professionalRes) throw new BadRequestException(ProfessionalMessages.PROFESSIONAL_NOT_FOUND);
    return professionalRes;
  }
  async getProfessionalById(professional: string, selectors?: Record<string, number>): Promise<ProfessionalUser> {
    const professionalRes = await this.pps.getProfessionalByIdentifier({ _id: new Types.ObjectId(professional) }, selectors);
    if (!professionalRes) throw new BadRequestException(ProfessionalMessages.PROFESSIONAL_NOT_FOUND);
    return professionalRes;
  }
  async getProfessionalByUser(user: string): Promise<Professional> {
    const professionalRes = await this.pps.getProfessionalByUser(user);
    if (!professionalRes) throw new BadRequestException(ProfessionalMessages.PROFESSIONAL_NOT_FOUND);

    return professionalRes;
  }
}
