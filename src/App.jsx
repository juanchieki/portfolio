import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory dark:bg-black text-black dark:text-ivory transition-colors">
      <header className="p-6 flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">Juanita Chieki</h1>
        <ThemeToggle />
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl mb-4">Portfolio (starter)</h2>
        <p>Theme toggle should switch color scheme. Continue building components.</p>
      </main>
    </div>
  );
}
