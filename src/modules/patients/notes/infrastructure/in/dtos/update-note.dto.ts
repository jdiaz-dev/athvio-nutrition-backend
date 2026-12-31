import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString } from 'class-validator';

@InputType()
export class UpdateNoteDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsUUID(7)
  note: string;

  @Field()
  @IsString()
  content: string;
}
