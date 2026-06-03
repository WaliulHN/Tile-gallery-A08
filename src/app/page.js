"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [featuredTiles, setFeaturedTiles] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch("/api/tiles");
        const data = await res.json();
        setFeaturedTiles(data.slice(0, 4)); // Get top 4
      } catch (error) {
        console.error("Error fetching featured tiles:", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen">
   
      <section className="hero bg-gradient-to-br from-info to-accent min-h-[500px] relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
        
        <div className="hero-content text-center text-neutral-content z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Discover Your Perfect Aesthetic
            </h1>
            <p className="text-xl mb-8 drop-shadow-md opacity-90">
              Transform your space with our premium collection of tiles
            </p>
            <Link href="/all-tiles" className="btn btn-lg btn-neutral hover:scale-105 transition-transform">
              Browse Now
            </Link>
          </div>
        </div>
      </section>

    
      <section className="bg-base-200 py-4 overflow-hidden border-y border-base-300">
        <div className="whitespace-nowrap animate-marquee flex gap-12 text-lg font-medium">
          <span>🎉 New Arrivals: Ceramic Blue Tile</span>
          <span>✨ Weekly Feature: Modern Geometric Patterns</span>
          <span> Best Seller: Marble White Collection</span>
          <span>💎 Join the Community of Designers</span>
          <span>🎉 New Arrivals: Ceramic Blue Tile</span>
          <span>✨ Weekly Feature: Modern Geometric Patterns</span>
          <span>🏆 Best Seller: Marble White Collection</span>
          <span>💎 Join the Community of Designers</span>
        </div>
      </section>

   
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Featured Tiles</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTiles.map((tile) => (
            <div key={tile.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-base-200">
              <figure className="px-4 pt-4">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="rounded-xl h-48 w-full object-cover"
                />
              </figure>
              <div className="card-body p-5">
                <h3 className="card-title text-lg">{tile.title}</h3>
                <div className="flex justify-between items-center">
                  <span className="badge badge-ghost badge-sm">{tile.category}</span>
                  <span className="text-primary font-bold text-xl">${tile.price}</span>
                </div>
                <div className="card-actions justify-end mt-4">
                  <Link href={`/tile/${tile.id}`} className="btn btn-primary btn-sm w-full">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/all-tiles" className="btn btn-outline btn-primary btn-wide">
            View All Tiles
          </Link>
        </div>
      </section>
    </div>
  );
}
