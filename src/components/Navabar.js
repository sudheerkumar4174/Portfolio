export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/10 backdrop-blur-md p-4 flex justify-between">
      <h1 className="font-bold text-lg">Venkata Sai Sudheer Kumar Batchu</h1>
      <div className="space-x-6">
        <a href="#about" className="hover:text-blue-400">About</a>
        <a href="#projects" className="hover:text-blue-400">Projects</a>
        <a href="#skills" className="hover:text-blue-400">Skills</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
      </div>
    </nav>
  );
}