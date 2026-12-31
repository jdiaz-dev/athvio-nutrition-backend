import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsNumber } from 'class-validator';

@InputType()
export class UpdatePlanAssignedWeekDayDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  program: string;

  @Field()
  @IsUUID(7)
  plan: string;

  @Field()
  @IsNumber()
  week: number;

  @Field()
  @IsNumber()
  day: number;
}
