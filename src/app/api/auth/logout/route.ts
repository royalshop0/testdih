import { NextResponse } from 'next/server'
import { deleteSession } from '@/lib/auth'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('session')?.value

    if (token) {
      await deleteSession(token)
    }

    const response = NextResponse.json(
      { message: 'Logout successful' },
      { status: 200 }
    )

    response.cookies.delete('session')

    return response
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
