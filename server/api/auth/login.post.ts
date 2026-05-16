import { z } from 'zod'
import bcrypt from 'bcryptjs'

export const loginSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6)
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  const result = loginSchema.safeParse(body)
  if (!result.success) {
    throw createError({
      statusCode: 400,
      message: 'Invalid input data',
      data: result.error.format()
    })
  }

  const { username, password } = result.data

  const user = await prisma.user.findUnique({
    where: { username }
  })

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw createError({
      statusCode: 401,
      message: 'Invalid credentials'
    })
  }

  // Use nuxt-auth-utils to set user session
  await setUserSession(event, {
    user: {
      id: user.id,
      username: user.username
    },
    loggedInAt: new Date().toISOString()
  })

  return {
    user: {
      id: user.id,
      username: user.username
    }
  }
})
