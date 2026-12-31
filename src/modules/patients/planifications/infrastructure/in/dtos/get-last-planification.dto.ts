import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class GetLastPlanificationDto {
  @Field()
  @IsUUID(7)
  patient!: string;
}
