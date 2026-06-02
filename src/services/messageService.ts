import { prisma } from '@/lib/prisma'

export async function createMessage(conversationId: string, content: string, role: string) {
  return prisma.message.create({
    data: {
      conversationId,
      content,
      role,
    },
  })
}

export async function getMessagesByConversation(conversationId: string) {
  return prisma.message.findMany({
    where: { conversationId },
    orderBy: { createdAt: 'asc' },
  })
}

export async function deleteMessage(id: string) {
  return prisma.message.delete({
    where: { id },
  })
}
