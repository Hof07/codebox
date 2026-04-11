import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-zinc-300 border-t-4 border-black pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-2 space-y-4">
          <div className="flex gap-2 items-center">
            {/* Make sure /logo_app.png exists in your public folder */}
            <Image src={"/logo_app.png"} alt="logo" height={40} width={40}  />
            <h2 className="text-3xl font-game text-white">CodeBox</h2>
          </div>
          <p className="text-zinc-400 max-w-sm leading-relaxed">
            The ultimate gamified coding platform. Master new skills, build projects, and level up your career without the boring lectures.
          </p>
          
          {/* Replaced Socials with a Gamified Server Status */}
          <div className="flex items-center gap-3 mt-6 bg-zinc-900 border-2 border-black rounded-lg p-3 w-fit shadow-[4px_4px_0px_#000]">
            <div className="h-3 w-3 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e] animate-pulse"></div>
            <span className="text-xs font-mono text-zinc-400 font-bold tracking-wider">
              SERVER STATUS: <span className="text-green-500">ONLINE</span>
            </span>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-5">
          <h4 className="font-game text-xl text-white tracking-widest flex items-center gap-2">
            Explore
          </h4>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="/courses" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">All Courses</Link></li>
            <li><Link href="/projects" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">Projects</Link></li>
            <li><Link href="/leaderboard" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">Leaderboard</Link></li>
            <li><Link href="/pricing" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">Pricing</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-5">
          <h4 className="font-game text-xl text-white tracking-widest">Support</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="/faq" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">Contact Us</Link></li>
            <li><Link href="/privacy" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-yellow-400 hover:translate-x-1 inline-block transition-transform">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t-4 border-black pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 font-game tracking-wider">
        <p>© {new Date().getFullYear()} CODEBOX INC. ALL RIGHTS RESERVED.</p>
        <p>VERSION 1.0.0</p>
      </div>
    </footer>
  );
}