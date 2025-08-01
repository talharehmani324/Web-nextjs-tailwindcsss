// Placeholder data
const columns = [
  { uid: "name", name: "Name", sortable: true },
  { name: "arn", uid: "arn" },
  { uid: "email", name: "Email", sortable: true },
  { uid: "region", name: "Region", sortable: true },
  { uid: "groups", name: "Groups", sortable: true },
  { uid: "permissions", name: "Permissions", sortable: true },
  { uid: "actions", name: "Actions" }
]

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "test1@gami.com",
    region: "us-east-1",
    groups: "group1, group2, group3, group4, group5",
    permissions: "admin, users, moderator",
    arn: " arn:aws:iam::123456789012:user/User1"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "test2@gami.com",
    region: "us-west-2",
    groups: "group1, group2",
    permissions: "admin, users",
    arn: " arn:aws:iam::123456789012:user/User2"
  },
  {
    id: 3,
    name: "Michael Johnson",
    email: "test3@gami.com",
    region: "us-west-2",
    groups: "group3, group4",
    permissions: "admin, moderator",
    arn: " arn:aws:iam::123456789012:user/User3"
  },
  {
    id: 4,
    name: "Emily Brown",
    email: "test4@gami.com",
    region: "us-west-2",
    groups: "group2, group5",
    permissions: "users, moderator",
    arn: " arn:aws:iam::123456789012:user/User4"
  },
  {
    id: 5,
    name: "Christopher Lee",
    email: "test5@gami.com",
    region: "us-west-2",
    groups: "group1, group3",
    permissions: "admin, moderator",
    arn: " arn:aws:iam::123456789012:user/User5"
  },
  {
    id: 6,
    name: "Jessica Taylor",
    email: "test6@gami.com",
    region: "us-west-2",
    groups: "group2, group4",
    permissions: "users, moderator",
    arn: " arn:aws:iam::123456789012:user/User6"
  },
  {
    id: 7,
    name: "David Martinez",
    email: "test7@gami.com",
    region: "us-west-2",
    groups: "group1, group5",
    permissions: "admin, moderator",
    arn: " arn:aws:iam::123456789012:user/User7"
  },
  {
    id: 8,
    name: "Sophia Rodriguez",
    email: "test8@gami.com",
    region: "us-west-2",
    groups: "group3, group4",
    permissions: "admin, users",
    arn: " arn:aws:iam::123456789012:user/User8"
  }
]

export { columns, users }
