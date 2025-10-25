import { Controller, Post, Get, Delete, Body, Param, Req } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  @Post('add')
  addToCart(@Body() body: { userId: number; productId: number; quantity: number }) {
    return this.cartService.addToCart(body.userId, body.productId, body.quantity);
  }

  @Get()
  getCart(@Req() req: any) {
    // Giả sử userId lấy từ request (sẽ cần auth sau)
    const userId = 1; // Tạm hardcode
    return this.cartService.getCart(userId);
  }

  @Delete(':productId')
  removeFromCart(@Req() req: any, @Param('productId') productId: string) {
    const userId = 1; // Tạm hardcode
    return this.cartService.removeFromCart(userId, +productId);
  }
}