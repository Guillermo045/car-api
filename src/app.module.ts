import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';

@Module({
  imports: [CarsModule],
})
export class AppModule {}
```

---

## Estructura final de `cars/`
```
cars/
  dto/
    create-car.dto.ts
  cars.controller.ts
  cars.controller.spec.ts
  cars.module.ts       ← nuevo
  cars.service.ts      ← nuevo