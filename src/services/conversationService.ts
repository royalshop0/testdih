import { prisma } from '@/lib/prisma'

export async function createConversation(userId: string, title: string, projectId?: string) {
  return prisma.conversation.create({
    data: {
      title,
      userId,
      projectId,
    },
  })
}

export async function getConversationsByUser(userId: string) {
  return prisma.conversation.findMany({
    where: { userId },
    include: {
      project: true,
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
    },
    orderBy: { updatedAt: 'desc' },
  })
}

export async function getConversationById(id: string, userId: string) {
  return prisma.conversation.findFirst({
    where: { id, userId },
    include: {
      project: true,
      messages: {
        orderBy: { createdAt: 'asc' },
      },
    },
  })
}

export async function updateConversation(id: string, userId: string, title?: string) {
  return prisma.conversation.updateMany({
    where: { id, userId },
    data: { title },
  })
}

export async function deleteConversation(id: string, userId: string) {
  return prisma.conversation.deleteMany({
    where: { id, userId },
  })
}
