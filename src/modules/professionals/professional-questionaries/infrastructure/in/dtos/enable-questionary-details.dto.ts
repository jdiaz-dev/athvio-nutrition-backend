import { Field, InputType } from '@nestjs/graphql';
import { ArrayNotEmpty, IsArray, IsBoolean, IsUUID, IsString, ValidateNested } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
class EnableQuestionaryDetail {
  @Field()
  @IsUUID(uuidVersion)
  questionaryDetail: string;

  @Field()
  @IsBoolean()
  isEnabled: boolean;
}

@InputType()
export class EnableQuestionaryDetailsDto {
  @Field()
  @IsUUID(uuidVersion)
  questionary: string;

  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  questionaryGroup: string;

  @Field(() => [EnableQuestionaryDetail])
  @IsArray()
  @ValidateNested()
  @ArrayNotEmpty()
  questionaryDetails: EnableQuestionaryDetail[];
}
