import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientQuestionaryDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  professional: string;
}
