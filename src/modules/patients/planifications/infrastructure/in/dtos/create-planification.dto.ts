import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, ValidateNested } from 'class-validator';
import {
  CalculatedMacrosInput,
  PatientInformationInput,
} from 'src/modules/patients/planifications/infrastructure/in/dtos/shared-inputs';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CreatePlanificationDto {
  @Field()
  @IsUUID(uuidVersion)
  patient!: string;

  @Field(() => PatientInformationInput)
  @ValidateNested()
  patientInformation: PatientInformationInput;

  @Field(() => CalculatedMacrosInput)
  @ValidateNested()
  configuredMacros!: CalculatedMacrosInput;
}
