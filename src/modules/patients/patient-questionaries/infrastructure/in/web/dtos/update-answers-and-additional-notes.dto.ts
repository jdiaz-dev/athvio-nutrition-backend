import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { PatientQuestionaryAnswersInput } from 'src/modules/patients/patient-questionaries/infrastructure/in/mobile/dtos/update-answers.dto';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
class AnswersAndAdditionalNotesInput extends PatientQuestionaryAnswersInput {
  @Field()
  @IsString()
  additionalNotes: string;
}

@InputType()
class PatientQuestionaryGroupInput {
  @Field()
  @IsUUID(uuidVersion)
  questionaryGroup: string;

  @Field(() => [AnswersAndAdditionalNotesInput])
  @ValidateNested()
  @Type(() => AnswersAndAdditionalNotesInput)
  questionaryDetails: AnswersAndAdditionalNotesInput[];
}

@InputType()
export class UpdateAnswersAndAdditionalNotesDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  questionary: string;

  @Field(() => [PatientQuestionaryGroupInput])
  @ValidateNested()
  @Type(() => PatientQuestionaryGroupInput)
  questionaryGroups: PatientQuestionaryGroupInput[];
}
