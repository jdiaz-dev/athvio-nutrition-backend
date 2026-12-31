import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class SendPatientQuestionaryDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  questionary: string;
}
