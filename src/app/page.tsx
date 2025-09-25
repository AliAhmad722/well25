export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      {/* Picture */}
      <img
        src="ali.jpg"
        alt="Ali Ahmad"
        className="w-32 h-32 rounded-full shadow-lg mb-4"
      />

      {/* Name */}
      <h1 className="text-3xl font-bold text-gray-800">Ali Ahmad</h1>

      {/* Introduction */}
      <p className="text-gray-600 mt-2 text-center max-w-md">
        Mera naam Ali Ahmad hai. Main Artificial Intelligence ka student hoon aur mujhe
        technology aur coding seekhna pasand hai.
      </p>
    </main>
  )
}
