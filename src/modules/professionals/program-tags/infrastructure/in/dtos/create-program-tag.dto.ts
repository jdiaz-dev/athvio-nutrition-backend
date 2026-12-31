import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CreateProgramTagDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  title: string;
}
