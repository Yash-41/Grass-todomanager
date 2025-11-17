import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../utils/hooks'
import { fetchTask } from '../features/tasks/tasksThunks'

export default function TaskDetails() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const nav = useNavigate()
  const { current, loading } = useAppSelector(s => s.tasks)

  useEffect(() => { if (id) dispatch(fetchTask(id)) }, [dispatch, id])

  if (loading) return <p className="text-center text-gray-400 mt-12">Loading...</p>
  if (!current) return <p className="text-center text-red-400 mt-12">No task found</p>

  return (
    <div className="max-w-2xl mx-auto bg-gray-800 text-white rounded-xl shadow-lg p-8 mt-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">{current.title}</h2>
      <p className="text-gray-300 mb-4">{current.description}</p>
      <p className="mb-6">
        <strong>Status:</strong>{' '}
        <span className={current.status === 'completed' ? 'text-green-400' : 'text-yellow-400'}>
          {current.status.charAt(0).toUpperCase() + current.status.slice(1)}
        </span>
      </p>
      <button
        onClick={() => nav('/dashboard')}
        className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2 rounded-md"
      >
        Back to Dashboard
      </button>
    </div>
  )
}
