"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function MyProfile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data, error } = await authClient.getSession();
        
        if (error || !data) {
          toast.error("Please login to view profile");
          router.push("/login");
          return;
        }
        
        setUser(data.user);
      } catch (error) {
        console.error("Error fetching profile:", error);
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-4xl mx-auto">
     
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <p className="text-base-content/70">Manage your account settings and preferences</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       
          <div className="card bg-base-100 shadow-xl md:col-span-1">
            <figure className="px-6 pt-6">
              <div className="avatar">
                <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img
                    src={user.image || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.name || "User") + "&background=0D8ABC&color=fff"}
                    alt="Profile"
                  />
                </div>
              </div>
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title text-2xl">{user.name || "User"}</h2>
              <p className="text-sm text-base-content/70">{user.email}</p>
              <div className="badge badge-primary mt-2">Member</div>
            </div>
          </div>

        
          <div className="card bg-base-100 shadow-xl md:col-span-2">
            <div className="card-body">
              <h3 className="card-title text-2xl mb-4">Account Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-base-content/60 block mb-1">Full Name</label>
                  <div className="flex items-center justify-between bg-base-200 rounded-lg p-3">
                    <span className="font-medium">{user.name || "Not set"}</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-base-content/60 block mb-1">Email Address</label>
                  <div className="flex items-center justify-between bg-base-200 rounded-lg p-3">
                    <span className="font-medium">{user.email}</span>
                    <span className="badge badge-success text-white">Verified</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-base-content/60 block mb-1">Profile Photo</label>
                  <div className="flex items-center justify-between bg-base-200 rounded-lg p-3">
                    <span className="font-medium truncate">{user.image || "No photo uploaded"}</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-base-content/60 block mb-1">Member Since</label>
                  <div className="bg-base-200 rounded-lg p-3">
                    <span className="font-medium">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Recently joined"}
                    </span>
                  </div>
                </div>
              </div>

          
              <div className="card-actions justify-end mt-6">
                <Link href="/my-profile/update" className="btn btn-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Update Information
                </Link>
              </div>
            </div>
          </div>
        </div>

     
        <div className="stats stats-vertical lg:stats-horizontal shadow w-full mt-6 bg-base-100">
          <div className="stat">
            <div className="stat-title">Profile Completion</div>
            <div className="stat-value text-primary">85%</div>
            <div className="stat-desc">Keep it updated!</div>
          </div>
          <div className="stat">
            <div className="stat-title">Account Status</div>
            <div className="stat-value text-success">Active</div>
            <div className="stat-desc">All systems go</div>
          </div>
        </div>
      </div>
    </div>
  );
}