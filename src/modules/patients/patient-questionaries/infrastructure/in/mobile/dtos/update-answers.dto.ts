import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { QuestionaryAnswer, QuestionaryAnswerScalar } from 'src/shared/infrastructure/nestjs/graphql/questionary-answer.scalar';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class PatientQuestionaryAnswersInput {
  @Field()
  @IsUUID(uuidVersion)
  questionaryDetail: string;

  @Field(() => QuestionaryAnswerScalar, { nullable: true })
  @IsOptional()
  answer?: QuestionaryAnswer | null;
}

@InputType()
class PatientQuestionaryGroupWithAnswersInput {
  @Field()
  @IsUUID(uuidVersion)
  questionaryGroup: string;

  @Field(() => [PatientQuestionaryAnswersInput])
  @ValidateNested()
  @Type(() => PatientQuestionaryAnswersInput)
  questionaryDetails: PatientQuestionaryAnswersInput[];
}

@InputType()
export class UpdateAnswersDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  questionary: string;

  @Field(() => [PatientQuestionaryGroupWithAnswersInput])
  @ValidateNested()
  @Type(() => PatientQuestionaryGroupWithAnswersInput)
  questionaryGroups: PatientQuestionaryGroupWithAnswersInput[];
}
