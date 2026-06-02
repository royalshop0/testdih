import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getSessionByToken } from '@/lib/auth'
import { getProjectById, updateProject, deleteProject } from '@/services/projectService'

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

    const project = await getProjectById(params.id, session.user.id)
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    return NextResponse.json({ project }, { status: 200 })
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

    const { name, description } = await request.json()
    await updateProject(params.id, session.user.id, name, description)

    return NextResponse.json({ message: 'Project updated' }, { status: 200 })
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

    await deleteProject(params.id, session.user.id)
    return NextResponse.json({ message: 'Project deleted' }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
