import Link from "next/link";

export default function Careers() {
  return (
    <div className="min-h-screen bg-base-200 py-16 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">Join Our Team</h1>
        <p className="text-xl text-base-content/80 mb-8 max-w-2xl mx-auto">
          We are always looking for passionate designers, developers, and tile enthusiasts to help us build the future of interior aesthetics.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 text-left">
         
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Senior UI/UX Designer</h2>
              <p className="text-sm text-primary font-bold">Remote / Full-time</p>
              <p className="text-base-content/70 mt-2">Help us design intuitive and beautiful interfaces for our growing platform.</p>
              <div className="card-actions justify-end mt-4">
                <button className="btn btn-outline btn-sm">Apply Now</button>
              </div>
            </div>
          </div>

        
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Tile Product Manager</h2>
              <p className="text-sm text-primary font-bold">Banani, Dhaka / Full-time</p>
              <p className="text-base-content/70 mt-2">Manage our catalog and work directly with artisan suppliers around the globe.</p>
              <div className="card-actions justify-end mt-4">
                <button className="btn btn-outline btn-sm">Apply Now</button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Link href="/" className="btn btn-ghost">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}