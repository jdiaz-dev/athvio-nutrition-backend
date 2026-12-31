import { Field, InputType } from '@nestjs/graphql';
import { IsInt, IsUUID, IsNumber, Min } from 'class-validator';

@InputType()
export class DuplicateProgramPlanDto {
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
  @IsInt()
  @Min(1)
  week: number;

  @Field()
  @IsNumber()
  @IsInt()
  @Min(1)
  day: number;
}
