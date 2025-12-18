import React from "react";
import {
  FiUserCheck,
  FiShield,
  FiLock,
  FiDatabase,
  FiLayers,
} from "react-icons/fi";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ================= HERO ================= */}
      <section className="bg-blue-700 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold">
            Authentication & Authorization
          </h1>
          <p className="mt-4 text-lg text-blue-100">
            Complete Notes for Laravel Backend and React Frontend Applications
          </p>
        </div>
      </section>

      {/* ================= OVERVIEW ================= */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">Overview</h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          Authentication and Authorization are core security concepts used in
          modern web applications. In a Laravel and React based system, these
          concepts are usually implemented using REST APIs, tokens, protected
          routes, and middleware.
          <br />
          <br />
          This page explains authentication and authorization in detail with a
          focus on real-world Laravel + React projects.
        </p>
      </section>

      {/* ================= AUTHENTICATION ================= */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <FiUserCheck className="text-blue-600" />
            Authentication
          </h2>

          <p className="text-gray-700 leading-relaxed text-lg">
            Authentication is the process of verifying the identity of a user.
            It ensures that the person accessing the system is who they claim to
            be.
          </p>

          <p className="mt-4 text-gray-700 leading-relaxed">
            In simple terms, authentication answers the question:
            <br />
            <strong className="text-gray-900">
              “Is this user really valid?”
            </strong>
          </p>

          <h3 className="text-xl font-semibold mt-8 mb-4">
            Authentication in Laravel + React
          </h3>

          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>User registers with name, email, and password</li>
            <li>Password is hashed and stored securely in the database</li>
            <li>User logs in using valid credentials</li>
            <li>Laravel generates an access token (JWT or Sanctum)</li>
            <li>React stores only the token (not sensitive user data)</li>
            <li>Token is sent with every API request</li>
          </ul>
        </div>
      </section>

      {/* ================= AUTHORIZATION ================= */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <FiShield className="text-green-600" />
            Authorization
          </h2>

          <p className="text-gray-700 leading-relaxed text-lg">
            Authorization determines what an authenticated user is allowed to do
            inside the system.
          </p>

          <p className="mt-4 text-gray-700 leading-relaxed">
            Authorization answers the question:
            <br />
            <strong className="text-gray-900">
              “What actions can this user perform?”
            </strong>
          </p>

          <h3 className="text-xl font-semibold mt-8 mb-4">
            Authorization Examples
          </h3>

          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>Admin can create, update, and delete users</li>
            <li>Editor can manage content but not users</li>
            <li>Normal user can only view their own profile</li>
          </ul>
        </div>
      </section>

      {/* ================= PROTECTED ROUTES ================= */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <FiLock className="text-red-600" />
            Protected Routes
          </h2>

          <p className="text-gray-700 leading-relaxed text-lg">
            Protected routes are routes that can only be accessed by
            authenticated users. If a user is not logged in, they are redirected
            to the login page.
          </p>

          <h3 className="text-xl font-semibold mt-8 mb-4">
            Protected Routes in React
          </h3>

          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>Token is checked before rendering a page</li>
            <li>If token is missing, user is redirected</li>
            <li>Dashboard and admin pages are protected</li>
          </ul>
        </div>
      </section>

      {/* ================= LARAVEL BACKEND ================= */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <FiDatabase className="text-purple-600" />
            Laravel Backend Responsibilities
          </h2>

          <ul className="list-disc list-inside space-y-3 text-gray-700 text-lg">
            <li>Handle user registration and login</li>
            <li>Generate and validate access tokens</li>
            <li>Protect API routes using middleware</li>
            <li>Return authenticated user via /me API</li>
            <li>Handle logout and token invalidation</li>
          </ul>
        </div>
      </section>

      {/* ================= REACT FRONTEND ================= */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <FiLayers className="text-indigo-600" />
            React Frontend Responsibilities
          </h2>

          <ul className="list-disc list-inside space-y-3 text-gray-700 text-lg">
            <li>Display login and registration forms</li>
            <li>Send API requests using Axios</li>
            <li>Attach token to every request</li>
            <li>Protect routes using Private/Auth routes</li>
            <li>Show authenticated user data dynamically</li>
          </ul>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-300 text-center py-8">
        <p className="text-sm">
          Authentication & Authorization Notes — Laravel + React
        </p>
      </footer>
    </div>
  );
};

export default Home;
