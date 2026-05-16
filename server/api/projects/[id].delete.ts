export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const id = getRouterParam(event, 'id')

  await prisma.project.delete({
    where: { id }
  })

  return { message: 'Project deleted' }
})
