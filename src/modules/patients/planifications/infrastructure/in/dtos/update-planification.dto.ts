import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, ValidateNested } from 'class-validator';
import {
  CalculatedMacrosInput,
  PatientInformationInput,
} from 'src/modules/patients/planifications/infrastructure/in/dtos/shared-inputs';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class UpdatePlanificationDto {
  @Field()
  @IsUUID(uuidVersion)
  patient!: string;

  @Field()
  @IsUUID(uuidVersion)
  planification!: string;

  @Field(() => PatientInformationInput)
  @ValidateNested()
  patientInformation: PatientInformationInput;

  @Field(() => CalculatedMacrosInput)
  @ValidateNested()
  configuredMacros!: CalculatedMacrosInput;
}
