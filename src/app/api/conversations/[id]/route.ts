import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getSessionByToken } from '@/lib/auth'
import { getConversationById, updateConversation, deleteConversation } from '@/services/conversationService'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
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

    const conversation = await getConversationById(params.id, session.user.id)
    if (!conversation) {
      return NextResponse.json({ error: 'Conversation not found' }, { status: 404 })
    }

    return NextResponse.json({ conversation }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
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

    const { title } = await request.json()
    await updateConversation(params.id, session.user.id, title)

    return NextResponse.json({ message: 'Conversation updated' }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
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

    await deleteConversation(params.id, session.user.id)
    return NextResponse.json({ message: 'Conversation deleted' }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
