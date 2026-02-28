import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CatalogService } from './catalog.service';

@ApiTags('catalog')
@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get()
  @ApiOperation({ summary: 'Catálogo completo (tamaños, sabores, coberturas, decoraciones, mensajes)' })
  getFullCatalog() { return this.catalogService.getFullCatalog(); }

  @Get('sizes')
  @ApiOperation({ summary: 'Tamaños disponibles' })
  getSizes() { return this.catalogService.getSizes(); }

  @Get('flavors')
  @ApiOperation({ summary: 'Sabores disponibles' })
  getFlavors() { return this.catalogService.getFlavors(); }

  @Get('frostings')
  @ApiOperation({ summary: 'Coberturas disponibles' })
  getFrostings() { return this.catalogService.getFrostings(); }

  @Get('toppings')
  @ApiOperation({ summary: 'Decoraciones disponibles' })
  getToppings() { return this.catalogService.getToppings(); }

  @Get('messages')
  @ApiOperation({ summary: 'Opciones de mensaje' })
  getMessages() { return this.catalogService.getMessages(); }
}
