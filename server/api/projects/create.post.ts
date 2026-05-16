import { z } from 'zod'

export const projectSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  tools: z.array(z.string()),
  situation: z.string().min(1),
  task: z.string().min(1),
  action: z.string().min(1),
  result: z.string().min(1),
  imageUrl: z.string().optional(),
  externalLink: z.string().optional()
})

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  
  const body = await readBody(event)
  const result = projectSchema.safeParse(body)
  
  if (!result.success) {
    throw createError({
      statusCode: 400,
      message: 'Invalid project data',
      data: result.error.format()
    })
  }

  return await prisma.project.create({
    data: result.data
  })
})
