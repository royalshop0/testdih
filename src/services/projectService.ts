import { prisma } from '@/lib/prisma'

export async function createProject(userId: string, name: string, description?: string) {
  return prisma.project.create({
    data: {
      name,
      description,
      userId,
    },
  })
}

export async function getProjectsByUser(userId: string) {
  return prisma.project.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getProjectById(id: string, userId: string) {
  return prisma.project.findFirst({
    where: { id, userId },
    include: {
      conversations: true,
    },
  })
}

export async function updateProject(id: string, userId: string, name?: string, description?: string) {
  return prisma.project.updateMany({
    where: { id, userId },
    data: { name, description },
  })
}

export async function deleteProject(id: string, userId: string) {
  return prisma.project.deleteMany({
    where: { id, userId },
  })
}
