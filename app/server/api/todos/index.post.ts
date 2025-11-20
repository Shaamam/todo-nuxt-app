import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    return await prisma.todo.create({
        data: {
            title: body.title,
            description: body.description || null
        }
    })
})
