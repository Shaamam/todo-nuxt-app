import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
    const id = parseInt(event.context.params!.id)
    const body = await readBody(event)

    return await prisma.todo.update({
        where: { id },
        data: body
    })
})
