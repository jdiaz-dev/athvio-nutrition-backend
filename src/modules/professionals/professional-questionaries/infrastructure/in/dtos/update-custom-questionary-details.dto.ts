import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsBoolean, IsUUID, IsString, ValidateNested, IsEnum } from 'class-validator';
import { OptionType } from 'src/shared/infrastructure/database/schemas/questionary-base.schema';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class UpdateCustomQuestionaryDetailInput {
  @Field()
  @IsUUID(uuidVersion)
  questionaryDetail: string;

  @Field()
  @IsString()
  fieldName: string;

  @Field()
  @IsString()
  associatedQuestion: string;

  @Field(() => OptionType)
  @IsEnum(OptionType)
  optionType: OptionType;

  @Field()
  @IsBoolean()
  isEnabled: boolean;
}

@InputType()
export class UpdateCustomQuestionaryDetailsDto {
  @Field()
  @IsUUID(uuidVersion)
  questionary: string;

  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  questionaryGroup: string;

  @Field(() => [UpdateCustomQuestionaryDetailInput])
  @ValidateNested()
  @Type(() => UpdateCustomQuestionaryDetailInput)
  questionaryDetailsInput: UpdateCustomQuestionaryDetailInput[];
}
