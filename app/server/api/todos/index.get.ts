import prisma from '~/server/utils/prisma'

export default defineEventHandler(async () => {
    return await prisma.todo.findMany({
        orderBy: { createdAt: 'desc' }
    })
})
