import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class GetQuestionaryForPatientDto {
  @Field()
  @IsUUID(7)
  patientQuestionary: string;

  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsUUID(7)
  professional: string;
}
