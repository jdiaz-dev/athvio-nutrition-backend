import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString, IsUUID } from 'class-validator';
import { MacrosInput } from 'src/shared/adapters/nestjs/dtos/macros-input.dto';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class IngredientInput extends MacrosInput {
  @Field()
  @IsString()
  amount: string;

  @Field()
  @IsString()
  name: string;

  @Field()
  @IsString()
  label: string;

  @Field({ nullable: true })
  @IsUUID(uuidVersion)
  @IsOptional()
  internalFood?: string;
}
