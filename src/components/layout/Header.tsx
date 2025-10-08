import { auth } from '../../lib/auth'

export function Header() {
  const user = auth.getUser()
  
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, Dr. {user?.name}
          </h1>
          <p className="text-gray-600">
            Here's today's appointment schedule
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-medium">{user?.name}</p>
            <p className="text-sm text-gray-600 capitalize">{user?.role}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  )
}