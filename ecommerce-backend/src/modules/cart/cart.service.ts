import { Injectable } from '@nestjs/common';

@Injectable()
export class CartService {
  private cart: { userId: number; productId: number; quantity: number }[] = [];

  addToCart(userId: number, productId: number, quantity: number) {
    const existingItem = this.cart.find(
      item => item.userId === userId && item.productId === productId,
    );
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ userId, productId, quantity });
    }
    return this.cart.filter(item => item.userId === userId);
  }

  getCart(userId: number) {
    return this.cart.filter(item => item.userId === userId);
  }

  removeFromCart(userId: number, productId: number) {
    this.cart = this.cart.filter(
      item => !(item.userId === userId && item.productId === productId),
    );
    return this.cart.filter(item => item.userId === userId);
  }
}