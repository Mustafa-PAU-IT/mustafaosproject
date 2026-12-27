'use client';




export default function HomePage() {
  return (
    <div>
      <header className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-center">Welcome to My Next.js App</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h2 className="text-lg text-center">Hi there! Welcome to the home page.</h2>
        <h2 className="text-md text-center">My name Is Mustafa And I Am learning Next.js to build modern web applications.</h2>
        <h2 className="text-sm text-center">This is the Main Page for OS Project</h2>
        <h3 className="text-lg text-center border border-white/20 p-4 m-4">This Text will only show to Test Page before merge with main page</h3>
      </main>

    </div>


  )
}