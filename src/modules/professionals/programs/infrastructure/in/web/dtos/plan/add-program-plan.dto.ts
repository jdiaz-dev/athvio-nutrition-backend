import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {  IsUUID, ValidateNested } from 'class-validator';
import { PlanBodyInput } from 'src/shared/adapters/nestjs/dtos/plan-body.input';

@InputType()
export class AddProgramPlanDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  program: string;

  @Field()
  @ValidateNested()
  @Type(() => PlanBodyInput)
  planBody: PlanBodyInput;
}
