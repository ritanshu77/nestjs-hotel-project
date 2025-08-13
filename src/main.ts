import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppService } from './app.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule,{ cors: true });
  console.log("=================process.env.PORT=====================================",process.env.PORT);
  
  await app.listen(process.env.PORT);

  const cronService = app.get(AppService);
  // cronService.handleCron();
  // cronService.expediaFunction();
  

}
bootstrap();
