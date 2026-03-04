import axios from 'axios'
import apiClient from './client'
import { API_BASE_URL } from '../config/api'

const AUTH_LOGIN_URL = `${API_BASE_URL}/api/v1/super-admin/login`

export interface LoginCredentials {
  username: string
  password: string
}

export interface AuthUser {
  id: number
  name: string
  username: string
}

export interface LoginResponse {
  message?: string
  token?: string
  token_type?: string
  user?: AuthUser
}

export interface TokenStatusResponse {
  valid?: boolean
  expires_in?: number
  message?: string
}

export async function login(
  username: string,
  password: string
): Promise<LoginResponse> {
  const { data } = await axios.post<LoginResponse>(AUTH_LOGIN_URL, {
    username,
    password,
  })

  if (data.token) {
    localStorage.setItem('token', data.token)
  }
  if (data.user) {
    localStorage.setItem('user', JSON.stringify(data.user))
  }
  return data
}

export async function refreshToken(): Promise<void> {
  const { data } = await apiClient.post<LoginResponse>(
    '/api/v1/super-admin/refresh'
  )
  if (data.token) {
    localStorage.setItem('token', data.token)
  }
}

export async function checkTokenStatus(): Promise<TokenStatusResponse> {
  const { data } = await apiClient.get<TokenStatusResponse>(
    '/api/v1/super-admin/token/status'
  )
  return data
}

export function getStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem('user')
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

export function logout(): void {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
