import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogModule } from './catalog/catalog.module';
import { OrdersModule } from './orders/orders.module';
import { WhatsappModule } from './whatsapp/whatsapp.module';
import { Order } from './orders/entities/order.entity';
import appConfig from './config/app.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'sqljs',
      location: 'dulcemanzanita.db',
      autoSave: true,
      entities: [Order],
      synchronize: true,   // usar migraciones en producción
      logging: process.env.NODE_ENV === 'development',
    }),
    CatalogModule,
    OrdersModule,
    WhatsappModule,
  ],
})
export class AppModule {}
