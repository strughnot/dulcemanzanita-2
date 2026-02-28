import {
  IsString,
  IsOptional,
  IsArray,
  IsNumber,
  IsEmail,
  IsIn,
  ValidateNested,
  ArrayMinSize,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CakeItemDto {
  @ApiProperty({ example: 'medium' })
  @IsString()
  size: string;

  @ApiProperty({ example: 'chocolate' })
  @IsString()
  flavor: string;

  @ApiProperty({ example: 'ganache' })
  @IsString()
  frosting: string;

  @ApiProperty({ example: ['fruits', 'gold'] })
  @IsArray()
  @IsString({ each: true })
  toppings: string[];

  @ApiProperty({ example: 'bday' })
  @IsString()
  message: string;

  @ApiPropertyOptional({ example: '¡Feliz cumple Manzanita!' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  customMessage?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;

  @ApiProperty({ description: 'Subtotal calculado para este pastel' })
  @IsNumber()
  subtotal: number;
}

export class CreateOrderDto {
  @ApiPropertyOptional({ example: 'Laura Pérez' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  customerName?: string;

  @ApiPropertyOptional({ example: '5491198765432' })
  @IsOptional()
  @IsString()
  customerPhone?: string;

  @ApiPropertyOptional({ example: 'laura@email.com' })
  @IsOptional()
  @IsEmail()
  customerEmail?: string;

  @ApiProperty({ type: [CakeItemDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CakeItemDto)
  items: CakeItemDto[];

  @ApiProperty({ example: 6200 })
  @IsNumber()
  totalPrice: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}

export class UpdateOrderStatusDto {
  @ApiProperty({
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
  })
  @IsIn(['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'])
  status: string;
}
