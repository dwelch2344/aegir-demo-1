export const resolvers = {
  Query: {
    iamInfo: async () => ({
      id: '1',
      name: 'Iam Service',
      createdAt: new Date().toISOString(),
    }),
  },
  IamInfo: {
    __resolveReference: async (ref: { id: string }) => ({
      id: ref.id,
      name: 'Iam Service',
      createdAt: new Date().toISOString(),
    }),
  },
}
