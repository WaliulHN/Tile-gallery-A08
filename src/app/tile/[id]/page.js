"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function TileDetails() {
  const params = useParams();
  const router = useRouter();
  const [tile, setTile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      try {
        const session = await authClient.getSession();
        if (!session.data) {
          router.push("/login?redirect=/tile/" + params.id);
          return;
        }
        setUser(session.data.user);
      } catch (error) {
        console.error("Auth error:", error);
        router.push("/login");
      }
    };

    checkAuth();
  }, [params.id, router]);

  useEffect(() => {
    const fetchTile = async () => {
      try {
        const response = await fetch("/api/tiles");
        const tiles = await response.json();
        const foundTile = tiles.find((t) => t.id === params.id);
        setTile(foundTile);
      } catch (error) {
        console.error("Failed to fetch tile:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchTile();
    }
  }, [params.id, user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!tile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Tile not found</h2>
          <Link href="/all-tiles" className="btn btn-primary">
            Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-6xl mx-auto">
  
        <Link href="/all-tiles" className="btn btn-ghost btn-sm mb-6">
          ← Back to Gallery
        </Link>

        <div className="card bg-base-100 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            
              <div className="grid grid-cols-4 gap-2">
                <div className="rounded-lg overflow-hidden border-2 border-primary">
                  <img src={tile.image} alt="Main" className="w-full h-20 object-cover" />
                </div>
                <div className="rounded-lg overflow-hidden border-2 border-base-300">
                  <img src={tile.image} alt="View 2" className="w-full h-20 object-cover opacity-60" />
                </div>
                <div className="rounded-lg overflow-hidden border-2 border-base-300">
                  <img src={tile.image} alt="View 3" className="w-full h-20 object-cover opacity-60" />
                </div>
                <div className="rounded-lg overflow-hidden border-2 border-base-300">
                  <img src={tile.image} alt="View 4" className="w-full h-20 object-cover opacity-60" />
                </div>
              </div>
            </div>

         
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h1 className="text-4xl font-bold">{tile.title}</h1>
                  <span className={`badge ${tile.inStock ? 'badge-success text-white' : 'badge-error text-white'} badge-lg`}>
                    {tile.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                <p className="text-lg text-base-content/70">{tile.description}</p>
              </div>

       
              <div className="bg-primary/10 rounded-xl p-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">${tile.price}</span>
                  <span className="text-base-content/60">per tile</span>
                </div>
              </div>

        
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Specifications</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-base-200 rounded-lg p-3">
                    <p className="text-sm text-base-content/60">Category</p>
                    <p className="font-semibold capitalize">{tile.category}</p>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3">
                    <p className="text-sm text-base-content/60">Material</p>
                    <p className="font-semibold">{tile.material}</p>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3">
                    <p className="text-sm text-base-content/60">Dimensions</p>
                    <p className="font-semibold">{tile.dimensions}</p>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3">
                    <p className="text-sm text-base-content/60">Style</p>
                    <p className="font-semibold">{tile.style}</p>
                  </div>
                </div>
              </div>

        
              <div className="flex items-center gap-3 bg-base-200 rounded-xl p-4">
                <div className="avatar placeholder">
                  <div className="bg-neutral text-neutral-content rounded-full w-12">
                    <span className="text-lg">{tile.creator.charAt(0)}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-base-content/60">Created by</p>
                  <p className="font-semibold">{tile.creator}</p>
                </div>
              </div>

     
              <div>
                <h3 className="text-xl font-semibold mb-3">Features</h3>
                <div className="flex flex-wrap gap-2">
                  {tile.tags.map((tag, index) => (
                    <span key={index} className="badge badge-outline badge-lg py-3">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

             
              <div className="flex gap-3 pt-4">
                <button className="btn btn-primary btn-lg flex-1">
                  Add to Cart
                </button>
                <button className="btn btn-outline btn-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}