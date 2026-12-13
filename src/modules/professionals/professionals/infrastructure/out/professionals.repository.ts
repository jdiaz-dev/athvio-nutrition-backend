import { CreateProfessionalDto } from 'src/modules/professionals/professionals/infrastructure/in/dtos/create-professional.dto';

export interface IProfessionalRepository {
  createProfessional(dto: CreateProfessionalDto): any;
  getProfessionalByEmail(email: string): any;
}
