import React from 'react'

import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

type Props = {
    children: React.ReactNode
}

export function ProtectedRoute({ children }: Props) {
    const { session } = useAuth()

    if (!session) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute