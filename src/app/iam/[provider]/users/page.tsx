"use client"
import { getAllUsers } from "@/lib/api/services/iam/aws/userService"
import { useEffect, useState } from "react"
import DataTable from "@/components/shared/table/DataTable"

const UsersPage = () => {
  const [users, setUsers] = useState([])
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getAllUsers()
        setUsers(userData as any)
      } catch (error: any) {
        console.error("Error fetching user:", error.message)
      }
    }

    fetchUser()
  }, [])

  // Todo: Initial Implementation added will Get Updated base on New Design.
  if (!users?.length) {
    return (
      <div className="h-full lg:px-6">
        <div className="mx-auto flex w-full max-w-[90rem] flex-col justify-center gap-3  px-4 py-5 lg:px-0">
          <div className="mt-2.5 w-full text-center">No Users found</div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full lg:px-6">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col justify-center gap-3  px-4 py-5 lg:px-0">
        <div className="w-full">
          <h1 className="my-[2rem] text-center text-3xl font-bold">
            List of Users
          </h1>
        </div>
        <DataTable />
      </div>
    </div>
  )
}

export default UsersPage
