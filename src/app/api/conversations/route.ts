import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getSessionByToken } from '@/lib/auth'
import { createConversation, getConversationsByUser } from '@/services/conversationService'

export async function GET(request: Request) {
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

    const conversations = await getConversationsByUser(session.user.id)
    return NextResponse.json({ conversations }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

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

    const { title, projectId } = await request.json()

    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const conversation = await createConversation(session.user.id, title, projectId)
    return NextResponse.json({ conversation }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
