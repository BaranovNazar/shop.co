import { Injectable } from '@nestjs/common';
import { AddGoodToCart } from 'DTO/cart.addGoodToCart.dto';
import { DeleteGoodFromCart } from 'DTO/cart.deleteGoodFromCart.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async addGoodToCart({ good_id, user_id, quantity }: AddGoodToCart) {
    try {
      const existingCartItem = await this.prisma.cart.findFirst({
        where: { good_id, user_id },
        include: {
          good: { select: { price: true } },
        },
      });

      if (existingCartItem) {
        const newQuantity = existingCartItem.quantity + quantity;
        const newTotalPrice = existingCartItem.good.price * newQuantity;

        const updatedItem = await this.prisma.cart.update({
          where: { position_id: existingCartItem.position_id },
          data: {
            quantity: newQuantity,
            total_price: newTotalPrice,
          },
          include: {
            good: {
              select: {
                good_name: true,
                price: true,
                size: true,
                color: true,
              },
            },
          },
        });

        return updatedItem;
      } else {
        const good = await this.prisma.goods.findUnique({
          where: { good_id },
          select: { price: true },
        });

        if (!good) throw new Error('Good not found.');

        const totalPrice = good.price * quantity;

        const newItem = await this.prisma.cart.create({
          data: {
            good_id,
            user_id,
            quantity,
            total_price: totalPrice,
          },
          include: {
            good: {
              select: {
                good_name: true,
                price: true,
                size: true,
                color: true,
              },
            },
          },
        });

        return newItem;
      }
    } catch (error) {
      console.log('Ошибка при добавлении в корзину:', error);
      throw new Error('Ошибка при добавлении товара в корзину');
    }
  }

  async getGoodsFromCart(user_id: number) {
    try {
      return await this.prisma.cart.findMany({
        where: { user_id },
        include: {
          good: true,
        },
      });
    } catch (error) {
      throw new Error(error);
    }
  }

  async deleteGoodFromCart({ user_id, good_id }: DeleteGoodFromCart) {
    try {
      return await this.prisma.cart.deleteMany({
        where: {
          user_id,
          good_id,
        },
      });
    } catch (error) {
      throw new Error(error);
    }
  }
}
