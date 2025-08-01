import { httpDelete, httpGet, httpPost, httpPut } from '@/lib/api/httpWrapper'


// Todo: Types Will be defined for User Specific to axios `Unknown` Type as Generic Type are defined inside AxiosWrapper API Request

export const getUser = async (userId: Number) => {
  return await httpGet(`/users/${userId}`)
}
export const getAllUsers = async () => {
  return await httpGet('/users')
}

export const createUser = async (userData: any) => {
  return await httpPost('/users', userData)
}

export const updateUser = async (userId: Number, userData: any) => {
  return await httpPut(`/users/${userId}`, userData)
}

export const deleteUser = async (userId: any) => {
  return await httpDelete(`/users/${userId}`, {})
}

export const deleteAllUsers = async () => {
  return await httpDelete('/users', {})
}


