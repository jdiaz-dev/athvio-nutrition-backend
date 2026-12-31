import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class GetProgramTagsDto {
  @Field()
  @IsUUID(7)
  professional: string;
}
