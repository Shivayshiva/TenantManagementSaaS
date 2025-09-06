import { UserManagement } from "@/components/user-management"

export default function UsersPage() {
  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col overflow-hidden">
        <UserManagement />
      </div>
    </div>
  )
}
