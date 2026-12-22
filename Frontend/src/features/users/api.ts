export const userPaths = {
  all: "/admin/users",
  managers: "/admin/managers",
  recruiters: "/admin/recruiters",
  create: "/admin/users",
  role: (id: string) => "/admin/users/" + encodeURIComponent(id) + "/role",
  remove: (id: string) => "/admin/users/" + encodeURIComponent(id),
};