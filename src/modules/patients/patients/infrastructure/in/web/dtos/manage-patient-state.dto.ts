import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { PatientState } from 'src/shared/enums/project';

@InputType()
export class ManagePatientStateDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  patient: string;

  @Field(() => String)
  @IsEnum(PatientState)
  state: string;
}
