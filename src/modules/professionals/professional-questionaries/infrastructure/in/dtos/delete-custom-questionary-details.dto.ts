import { Field, InputType } from '@nestjs/graphql';
import { ArrayNotEmpty, IsArray, IsUUID, IsString } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class DeleteCustomQuestionaryDetailsDto {
  @Field()
  @IsUUID(uuidVersion)
  questionary: string;

  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  questionaryGroup: string;

  @Field(() => [String])
  @IsArray()
  @ArrayNotEmpty()
  @IsUUID(uuidVersion, { each: true })
  questionaryDetails: string[];
}
