import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getSessionByToken } from '@/lib/auth'
import { createMessage } from '@/services/messageService'

export async function POST(request: Request) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('session')?.value

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const session = await getSessionByToken(token)
    if (!session || new Date() > session.expiresAt) {
      return NextResponse.json({ error: 'Invalid session' }, { status: 401 })
    }

    const { conversationId, content, role } = await request.json()

    if (!conversationId || !content || !role) {
      return NextResponse.json(
        { error: 'conversationId, content, and role are required' },
        { status: 400 }
      )
    }

    const message = await createMessage(conversationId, content, role)
    return NextResponse.json({ message }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
