import { Field, InputType } from '@nestjs/graphql';
import { IsDate, IsEnum, IsUUID } from 'class-validator';
import { PatientPlanTypeDates } from 'src/modules/patients/patient-plans/helpers/enums';
import { GetRecordsBaseDto } from 'src/shared/infrastructure/nestjs/dtos/get-records-base.dto';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientPlansForMobileDto extends GetRecordsBaseDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsDate()
  currentDate: Date;

  @Field(() => String)
  @IsEnum(PatientPlanTypeDates)
  patientPlanTypeDate: PatientPlanTypeDates;
}
