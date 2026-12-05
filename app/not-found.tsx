import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background-primary flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-[clamp(6rem,15vw,12rem)] font-display font-black leading-none tracking-tighter text-text-primary mb-4">
        404
      </h1>
      <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-6">
        Craving something that doesn't exist?
      </h2>
      <p className="text-text-muted max-w-md mx-auto mb-10">
        We couldn't find the page you're looking for. It might have been moved, deleted, or maybe it was just a midnight hallucination.
      </p>
      <Link 
        href="/" 
        className="px-8 py-4 rounded-full bg-accent-primary text-white font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-xl shadow-accent-primary/20"
      >
        Back to Home
      </Link>
    </div>
  );
}
