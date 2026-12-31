import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class GetProfessionalDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;
}
