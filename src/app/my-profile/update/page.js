"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function UpdateProfile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    image: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data, error } = await authClient.getSession();
        
        if (error || !data) {
          router.push("/login");
          return;
        }
        
        setUser(data.user);
        setFormData({
          name: data.user.name || "",
          image: data.user.image || "",
        });
      } catch (error) {
        console.error("Error:", error);
        router.push("/login");
      }
    };

    fetchUser();
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await authClient.updateUser({
        name: formData.name,
        image: formData.image,
      });

      if (error) {
        toast.error(error.message || "Failed to update profile");
      } else {
        toast.success("Profile updated successfully!");
        router.push("/my-profile");
      }
    } catch (error) {
      toast.error("An error occurred while updating");
      console.error("Update error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-2xl mx-auto">
     
        <div className="mb-8">
          <Link href="/my-profile" className="btn btn-ghost btn-sm mb-4">
            ← Back to Profile
          </Link>
          <h1 className="text-4xl font-bold mb-2">Update Profile</h1>
          <p className="text-base-content/70">Edit your personal information</p>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-6">
          
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Full Name</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="input input-bordered"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <label className="label">
                  <span className="label-text-alt text-base-content/60">
                    This will be displayed on your profile
                  </span>
                </label>
              </div>

             
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Profile Photo URL</span>
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  className="input input-bordered"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
                <label className="label">
                  <span className="label-text-alt text-base-content/60">
                    Enter a URL for your profile picture (optional)
                  </span>
                </label>
              </div>

             
              {(formData.image || formData.name) && (
                <div className="bg-base-200 rounded-lg p-6">
                  <label className="label">
                    <span className="label-text font-semibold">Preview</span>
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="avatar">
                      <div className="w-16 rounded-full">
                        <img
                          src={formData.image || "https://ui-avatars.com/api/?name=" + encodeURIComponent(formData.name || "User") + "&background=0D8ABC&color=fff"}
                          alt="Preview"
                        />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold">{formData.name || "Your Name"}</p>
                      <p className="text-sm text-base-content/70">{user.email}</p>
                    </div>
                  </div>
                </div>
              )}

             
              <div className="card-actions justify-end gap-3 mt-6">
                <Link href="/my-profile" className="btn btn-ghost">
                  Cancel
                </Link>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Updating...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Update Information
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}