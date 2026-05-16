import { projectSchema } from './create.post'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const id = getRouterParam(event, 'id')
  
  const body = await readBody(event)
  const result = projectSchema.partial().safeParse(body)
  
  if (!result.success) {
    throw createError({
      statusCode: 400,
      message: 'Invalid update data'
    })
  }

  return await prisma.project.update({
    where: { id },
    data: result.data
  })
})
