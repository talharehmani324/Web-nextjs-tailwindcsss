export const Routes = {
  Dashboard: "/dashboard",
  Policies: "/list/policies",
  Roles: "/list/roles",
  Groups: "/list/groups",
  Users: "/list/users",
  ServiceAccounts: "/list/service-accounts"
}

interface Ticket {
  roles: number
  policies: number
  users: number
  groups: number
  serviceAccounts: number
}

export type Tile = {
  title: string
  count: keyof Ticket // This ensures count is a valid key of the Ticket type
  iconName: string
  to: string | null
}

export type AdminMenuTile = {
  title: string
  to: string
}

export const PagesRoutes: Tile[] = [
  {
    title: "Policies",
    count: "policies",
    iconName: "MdOutlinePolicy",
    to: null
  },
  {
    title: "Roles",
    count: "roles",
    iconName: "AiOutlineControl",
    to: null
  },
  {
    title: "Users",
    count: "users",
    iconName: "AiOutlineUserSwitch",
    to: null
  },
  {
    title: "Groups",
    count: "groups",
    iconName: "AiOutlineGroup",
    to: null
  },
  {
    title: "Service Accounts",
    count: "serviceAccounts",
    iconName: "AiOutlineTeam",
    to: null
  }
]
export const AdminMenuRoutes: AdminMenuTile[] = [
  { title: "Dashboard", to: Routes.Dashboard },
  { title: "Manage Policies", to: Routes.Policies },
  { title: "Manage Roles", to: Routes.Roles },
  { title: "Manage Groups", to: Routes.Groups },
  { title: "Manage Users", to: Routes.Users }
]
