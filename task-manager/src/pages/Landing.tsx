import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 to-gray-800 text-white px-6 pt-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center">
          Welcome to Task Manager
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8 text-center max-w-2xl">
          Keep track of your tasks effortlessly! Organize, add, edit, and delete tasks with a modern interface powered by Redux Toolkit and secure authentication using Clerk.
        </p>
        <button
          onClick={() => nav("/sign-in")}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg text-white font-semibold transition"
        >
          Sign In / Sign Up
        </button>
      </div>

      {/* Features Section */}
      <div className="bg-gray-900 text-white py-20 px-6 md:px-20">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
    Why Choose Task Manager?
  </h2>

  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
    <div className="bg-gray-800 rounded-xl shadow-lg p-8 text-center hover:scale-105 transition transform">
      <h3 className="font-semibold text-xl mb-4">Easy Task Management</h3>
      <p>Quickly add, edit, or delete tasks and keep your workflow organized.</p>
    </div>
    <div className="bg-gray-800 rounded-xl shadow-lg p-8 text-center hover:scale-105 transition transform">
      <h3 className="font-semibold text-xl mb-4">Secure Authentication</h3>
      <p>Clerk ensures secure sign-in and sign-up with minimal effort.</p>
    </div>
    <div className="bg-gray-800 rounded-xl shadow-lg p-8 text-center hover:scale-105 transition transform">
      <h3 className="font-semibold text-xl mb-4">Redux-Powered</h3>
      <p>All your tasks are managed seamlessly with Redux Toolkit state management.</p>
    </div>
  </div>
</div>


      {/* How to Use Section */}
      <div className="bg-gray-200 text-gray-900 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <ul className="max-w-3xl mx-auto space-y-6 list-decimal list-inside text-lg">
          <li>
            Sign up or log in securely using Clerk authentication.
          </li>
          <li>
            Navigate to the Dashboard to see all your tasks in one place.
          </li>
          <li>
            Add new tasks with a title, description, and status.
          </li>
          <li>
            Edit existing tasks or mark them as completed when done.
          </li>
          <li>
            Delete tasks you no longer need to keep your workspace clean.
          </li>
        </ul>
      </div>

      {/* Call-to-action Section */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-1 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Started Today!</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Sign in now and start organizing your tasks like a pro!
        </p>
        <button
          onClick={() => nav("/sign-in")}
          className="px-10 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg text-white font-semibold transition"
        >
          Sign In / Sign Up
        </button>
      </div>
    </div>
  );
}
