import { prisma } from "../../../config/db";
import { PaymentProvider, PaymentStatus } from "@prisma/client";

export class PaymentRepository {
  async create(data: {
    orderId: string;
    amount: number;
    provider: PaymentProvider;
    transactionId: string;
    status: PaymentStatus;
  }) {
    return prisma.payment.create({
      data: {
        orderId: data.orderId,
        amount: data.amount,
        provider: data.provider,
        transactionId: data.transactionId,
        status: data.status,
      },
    });
  }

  async findByOrderId(orderId: string) {
    return prisma.payment.findUnique({
      where: { orderId },
    });
  }
}
