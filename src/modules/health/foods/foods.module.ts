import { Module } from '@nestjs/common';
import { FoodsResolver } from 'src/modules/health/foods/infrastructure/in/foods.resolver';
import { GetFoodsService } from 'src/modules/health/foods/application/get-foods.service';
import { FoodTextSearcherService } from 'src/modules/health/foods/application/food-text-searcher.service';
import { AuthModule } from 'src/modules/auth/auth/auth.module';
import { SharedModule } from 'src/shared/shared.module';
import { FoodParserService } from 'src/modules/health/foods/application/foods-parser.service';
import { MongooseModule } from '@nestjs/mongoose';
import { InternalFood, InternalFoodSchema } from 'src/shared/infrastructure/database/schemas/internal-food.schema';
import { InternalFoodsPersistenceService } from 'src/modules/health/foods/infrastructure/out/internal-foods-persistence.service';
import { InternalFoodsDrizzleService } from 'src/modules/health/foods/infrastructure/out/internal-foods-drizzle.service';
import { CalculatorResolver } from 'src/modules/health/foods/infrastructure/in/calculator.resolver';
import { NutrientsCalculatorService } from 'src/modules/health/foods/application/nutrients-calculator.service';

const resolvers = [CalculatorResolver, FoodsResolver];

const internalServices = [
  GetFoodsService,
  FoodParserService,
  FoodTextSearcherService,
  InternalFoodsDrizzleService,
  // Consumers still inject InternalFoodsPersistenceService (mongo); the token now resolves to the drizzle (postgres) implementation
  { provide: InternalFoodsPersistenceService, useExisting: InternalFoodsDrizzleService },
  NutrientsCalculatorService,
];

@Module({
  imports: [MongooseModule.forFeature([{ name: InternalFood.name, schema: InternalFoodSchema }]), SharedModule, AuthModule],
  providers: [...resolvers, ...internalServices],
})
export class FoodsModule {}
