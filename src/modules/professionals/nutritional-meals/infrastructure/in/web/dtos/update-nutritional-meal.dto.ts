import { Field, InputType } from '@nestjs/graphql';
import { IsArray, IsUUID, IsOptional, IsString, ValidateNested } from 'class-validator';
import { IngredientDetailsInput } from 'src/shared/adapters/nestjs/dtos/ingredient-detail-input';
import { MacrosInput } from 'src/shared/adapters/nestjs/dtos/macros-input.dto';
import { UploadScalar } from 'src/shared/adapters/nestjs/graphql/upload.scalar';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class UpdateNutritionalMealDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  nutritionalMeal: string;

  @Field()
  @IsString()
  name: string;

  @Field(() => [IngredientDetailsInput], { nullable: false })
  @IsArray()
  @ValidateNested()
  ingredientDetails: IngredientDetailsInput[];

  @Field()
  @IsString()
  cookingInstructions: string;

  @Field(() => MacrosInput)
  macros: MacrosInput;

  @Field(() => UploadScalar, { nullable: true })
  @IsOptional()
  image?: UploadScalar;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  imageSource?: string;
}
