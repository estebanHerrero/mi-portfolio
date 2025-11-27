export default function Hero() {
  return (
    <section className="min-h-screen bg-white px-6 flex flex-col justify-between pt-10 relative font-montserrat">

      {/* Top Bar */}
      <header className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <spam className="text-3xl font-regular tracking-tighter">l</spam>
          <span className="text-3xl font-semibold">h</span>
          <span className="w-2 h-2 bg-green-500 rounded-full mt-4"></span>
        </div>

        {/* Menu Icon */}
        <div className="w-7 h-7  border-blue-400 rounded-md grid grid-cols-2 p-0.5 gap-0.5">
          <span className="bg-[#9C27B0] rounded-sm"></span>
          <span className="bg-[#9C27B0] rounded-sm"></span>
          <span className="bg-[#9C27B0] rounded-sm"></span>
          <span className="bg-[#9C27B0] rounded-sm"></span>
        </div>
      </header>

      {/* Main Titles */}
      <div className="mt-10 space-y-">

        {/* UX / Diseñador / UI */}
        <div className="space-y-1 mb-10">
          <h2 className="text-5xl font-black  leading-none animate-fadeInUp">
            UX
          </h2>
          <span className="text-sm text-gray-500 pl-1 animate-fadeInUp delay-150">
            Diseñador
          </span>
           <h2 className="text-6xl font-black leading-none animate-fadeInUp delay-200">
            UI
          </h2>
        </div>

      

        {/* dev /  WEB / MOBILE */}
        <span className="text-sm text-gray-500 pl-1 animate-fadeInUp delay-300">dev</span>
        <h1 className="text-7xl font-black leading-none animate-fadeInUp delay-300">
          WEB
        </h1>
        <h1 className="text-7xl font-black leading-none animate-fadeInUp delay-400">
          MOBILE
        </h1>
      </div>

      {/* Contact Button */}
      <div className="flex justify-center mt-10 mb-24">
        <button className="px-8 py-3 text-sm font-semibold bg-green-500 text-white rounded-full shadow-lg active:scale-95 transition">
          contactame
        </button>
      </div>

      {/* Bottom Icon */}
      <div className="flex justify-center absolute bottom-8 w-full">
        <div className="text-blue-600 animate-bounce">
          <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
            <path
              d="M13 4v18M6 15l7 7 7-7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

    </section>
  );
}
