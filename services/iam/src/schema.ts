export const schema = `
  type IamInfo @key(fields: "id") {
    id: ID!
    name: String!
    createdAt: String!
  }

  extend type Query {
    iamInfo: IamInfo
  }
`
