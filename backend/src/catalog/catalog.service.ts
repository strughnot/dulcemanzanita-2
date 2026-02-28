import { Injectable } from '@nestjs/common';
import {
  CATALOG_SIZES,
  CATALOG_FLAVORS,
  CATALOG_FROSTINGS,
  CATALOG_TOPPINGS,
  CATALOG_MESSAGES,
  FullCatalog,
} from './catalog.data';

@Injectable()
export class CatalogService {
  getSizes()     { return CATALOG_SIZES; }
  getFlavors()   { return CATALOG_FLAVORS.filter((f) => f.available); }
  getFrostings() { return CATALOG_FROSTINGS.filter((f) => f.available); }
  getToppings()  { return CATALOG_TOPPINGS.filter((t) => t.available); }
  getMessages()  { return CATALOG_MESSAGES; }

  getFullCatalog(): FullCatalog {
    return {
      sizes:     this.getSizes(),
      flavors:   this.getFlavors(),
      frostings: this.getFrostings(),
      toppings:  this.getToppings(),
      messages:  this.getMessages(),
    };
  }
}
