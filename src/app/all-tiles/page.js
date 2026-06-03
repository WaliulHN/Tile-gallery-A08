"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function AllTiles() {
  const [tiles, setTiles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTiles = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/tiles?search=${search}`);
        const data = await response.json();
        setTiles(data);
      } catch (error) {
        console.error("Failed to fetch tiles:", error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchTiles();
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-6">The Gallery</h1>
        <div className="join w-full max-w-xl shadow-lg">
          <input
            type="text"
            placeholder="Search tiles..."
            className="input input-bordered join-item w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary join-item">Search</button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {tiles.map((tile) => (
            <div key={tile.id} className="card bg-base-100 shadow-xl">
              <figure className="px-4 pt-4">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="rounded-xl h-56 w-full object-cover"
                />
              </figure>
              <div className="card-body p-5">
                <h2 className="card-title text-lg">{tile.title}</h2>
                <p className="text-sm text-base-content/60">{tile.category}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-primary font-bold text-xl">${tile.price}</span>
                  <Link href={`/tile/${tile.id}`} className="btn btn-primary btn-sm">
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}