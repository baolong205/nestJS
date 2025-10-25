import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    { id: 1, name: 'iPhone 15', price: 999, stock: 10 },
    { id: 2, name: 'MacBook Pro', price: 1999, stock: 5 },
  ];

  findAll() {
    return this.products;
  }

  findOne(id: number) {  // ← THÊM MỚI
    return this.products.find(product => product.id === id);
  }
}