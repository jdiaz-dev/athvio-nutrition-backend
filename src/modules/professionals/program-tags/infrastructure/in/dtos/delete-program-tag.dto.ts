import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class DeleteProgramTagDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  programTag: string;
}
