import { Field, InputType } from '@nestjs/graphql';
import { IsDate, IsUUID } from 'class-validator';
import { PatientPlan } from 'src/modules/patients/patient-plans/infrastructure/out/patient-plan.schema';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class DuplicatePatientPlanDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  patientPlan: string;

  @Field()
  @IsDate()
  assignedDate: Date;

  patientPlanToDuplicate?: PatientPlan;
}
