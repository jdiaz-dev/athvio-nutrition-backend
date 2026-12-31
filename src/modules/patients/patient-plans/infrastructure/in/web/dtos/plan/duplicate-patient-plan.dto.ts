import { Field, InputType } from '@nestjs/graphql';
import { IsDate, IsUUID } from 'class-validator';
import { PatientPlan } from 'src/modules/patients/patient-plans/infrastructure/out/patient-plan.schema';

@InputType()
export class DuplicatePatientPlanDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsUUID(7)
  patientPlan: string;

  @Field()
  @IsDate()
  assignedDate: Date;

  patientPlanToDuplicate?: PatientPlan;
}
