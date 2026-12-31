import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsUUID, ValidateNested } from 'class-validator';
import { MealBodyInput } from 'src/shared/adapters/nestjs/dtos/meal-body.input';

@InputType()
export class AddMealDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  program: string;

  @Field()
  @IsUUID(7)
  plan: string;

  @Field(() => [MealBodyInput])
  @ValidateNested()
  @Type(() => MealBodyInput)
  meals: MealBodyInput[];
}
