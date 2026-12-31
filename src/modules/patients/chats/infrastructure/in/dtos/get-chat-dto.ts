import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsOptional } from 'class-validator';

@InputType()
export class GetChatDto {
  @Field({ nullable: true })
  @IsUUID(7)
  @IsOptional()
  professional?: string;

  @Field()
  @IsUUID(7)
  patient: string;
}
