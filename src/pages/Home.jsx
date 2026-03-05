import HeroSection from "../components/HeroSection";

function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-400 px-4 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <HeroSection />
      </div>
    </main>
  );
}

export default Home;
