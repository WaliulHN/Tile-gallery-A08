import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-base-200 py-16 px-4">
      <div className="max-w-4xl mx-auto bg-base-100 rounded-2xl shadow-xl p-8 md:p-12">
        <h1 className="text-4xl font-bold mb-6 text-center">About TileGallery</h1>
        <p className="text-lg text-base-content/80 mb-4 leading-relaxed">
          Welcome to <span className="font-bold text-primary">TileGallery</span>, your premier destination for high-quality, aesthetic tiles. 
          We believe that every space tells a story, and the right tiles can set the perfect tone for your narrative.
        </p>
        <p className="text-lg text-base-content/80 mb-6 leading-relaxed">
          From modern geometric patterns to classic marble finishes, our curated collection brings together the finest materials 
          from around the world to help you discover your perfect aesthetic.
        </p>
        <div className="text-center mt-8">
          <Link href="/all-tiles" className="btn btn-primary">
            Explore Our Collection
          </Link>
        </div>
      </div>
    </div>
  );
}