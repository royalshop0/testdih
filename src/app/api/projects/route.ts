import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getSessionByToken } from '@/lib/auth'
import { createProject, getProjectsByUser } from '@/services/projectService'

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

    const projects = await getProjectsByUser(session.user.id)
    return NextResponse.json({ projects }, { status: 200 })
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

    const { name, description } = await request.json()

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    const project = await createProject(session.user.id, name, description)
    return NextResponse.json({ project }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
