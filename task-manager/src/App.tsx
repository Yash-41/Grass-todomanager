import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import AddTask from './pages/AddTask'
import EditTask from './pages/EditTask'
import TaskDetails from './pages/TaskDetails'
import { SignedOut, SignedIn, SignIn, SignUp } from '@clerk/clerk-react'


function App() {
return (
<div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-6">
<Navbar />
<div style={{padding:16}}>
<Routes>
<Route path='/' element={<Landing />} />


<Route path='/sign-in/*' element={<SignIn />} />
<Route path='/sign-up/*' element={<SignUp />} />


<Route path='/dashboard' element={<SignedIn><Dashboard /></SignedIn>} />
<Route path='/add-task' element={<SignedIn><AddTask /></SignedIn>} />
<Route path='/edit-task/:id' element={<SignedIn><EditTask /></SignedIn>} />
<Route path='/tasks/:id' element={<SignedIn><TaskDetails /></SignedIn>} />


<Route path='*' element={<Navigate to='/' />} />
</Routes>
</div>
</div>
)
}


export default App