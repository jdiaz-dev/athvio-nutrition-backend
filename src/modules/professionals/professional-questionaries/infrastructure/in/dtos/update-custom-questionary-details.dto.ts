import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsBoolean, IsUUID, IsString, ValidateNested, IsEnum } from 'class-validator';
import { OptionType } from 'src/shared/adapters/database/schemas/questionary-base.schema';

@InputType()
export class UpdateCustomQuestionaryDetailInput {
  @Field()
  @IsUUID(7)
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
  @IsUUID(7)
  questionary: string;

  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsString()
  questionaryGroup: string;

  @Field(() => [UpdateCustomQuestionaryDetailInput])
  @ValidateNested()
  @Type(() => UpdateCustomQuestionaryDetailInput)
  questionaryDetailsInput: UpdateCustomQuestionaryDetailInput[];
}
