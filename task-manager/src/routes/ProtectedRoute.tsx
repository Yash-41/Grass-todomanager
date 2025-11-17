import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth, SignedIn, SignedOut } from '@clerk/clerk-react'


// Lightweight protected route using Clerk's SignedIn/SignedOut
export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
return (
<SignedIn>
{children}
</SignedIn>
)
}