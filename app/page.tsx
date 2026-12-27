'use client';




export default function HomePage() {
  return (
<<<<<<< HEAD
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-8 shadow-2xl text-white">
        <p className="text-xs uppercase tracking-widest text-sky-300 font-semibold mb-1">
          Temperature Converter Lab
        </p>
        <h1 className="text-2xl font-bold mb-6">Mustafa os Project — °C ↔ °F Converter</h1>

        <label className="block text-sm text-sky-100 mb-2">
          Enter Temperature ({mode === 'C_TO_F' ? 'Celsius °C' : 'Fahrenheit °F'})
        </label>
        <div className="flex gap-2 mb-5">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 25"
            className="flex-1 rounded-xl bg-white/15 border border-white/25 px-4 py-3 text-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            onClick={swap}
            className="rounded-xl bg-sky-500 hover:bg-sky-400 transition px-4 py-3 font-semibold text-sm whitespace-nowrap"
          >
            Swap ⇄
          </button>
=======
    <div>
      <header className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-center">Welcome to My Next.js App</h1>
>>>>>>> test
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h2 className="text-lg text-center">Hi there! Welcome to the home page.</h2>
        <h2 className="text-md text-center">My name Is Mustafa And I Am learning Next.js to build modern web applications.</h2>
        <h2 className="text-sm text-center">This is the Main Page for OS Project</h2>
      </main>

    </div>


  )
}