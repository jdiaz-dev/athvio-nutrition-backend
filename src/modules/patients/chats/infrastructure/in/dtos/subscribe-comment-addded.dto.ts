import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class SubscribePublishedMessageDto {
  @Field({ nullable: true })
  @IsUUID(7)
  professional?: string;

  @Field(() => String)
  @IsUUID(7)
  patient: string;
}
