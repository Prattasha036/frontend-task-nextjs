"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { HeartIcon } from "lucide-react";
import { useParams } from "next/navigation";

const NewsDetailsPage = () => {
  const { user, addToWishlist } = useAuth();
  const [post, setPost] = useState(null);

  const params = useParams();
  const id = params?.id;

  useEffect(() => {
    if (!id) return;

    fetch(`https://news-portal-api-data.onrender.com/api/news/${id}`, {
      cache: "no-store",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data);
        setPost(data.data || data);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load news!");
      });
  }, [id]);

  const handleWishlistClick = () => {
    if (!user) {
      toast.error("Please login first!", {
        description: "You need an account to save news to wishlist.",
      });
      return;
    }

    addToWishlist(post);
    toast.success("Added to wishlist!");
  };

  if (!post) {
    return (
      <div className="py-20 text-center font-bold text-lg">Loading news...</div>
    );
  }

  const formattedDate = post?.published_at
    ? new Date(post.published_at).toLocaleDateString()
    : "Unknown Date";

  return (
    <section className="py-12 px-4">
      <article className="max-w-4xl mx-auto p-6 shadow-md border rounded-lg bg-white border-gray-200">
        {/* Image */}
        {post?.imageUrl && (
          <div className="relative w-full h-[300px] md:h-[450px] mb-6">
            <Image
              src={post.imageUrl}
              alt={post.title || "News Image"}
              fill
              className="rounded-md object-cover"
              priority
            />
          </div>
        )}

        {/* Title + Wishlist */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
          <h2 className="text-3xl font-bold leading-tight text-black">
            {post?.title}
          </h2>

          <Button
            onClick={handleWishlistClick}
            variant="outline"
            className={`flex items-center gap-2 border-red-200 transition-all shrink-0 bg-white ${
              !user
                ? "opacity-40 grayscale cursor-not-allowed"
                : "hover:bg-red-50 hover:text-red-600 text-gray-700"
            }`}
          >
            <HeartIcon
              size={18}
              className={user ? "fill-red-500 text-red-500" : "text-gray-400"}
            />
            Add to Wishlist
          </Button>
        </div>

        {/* Meta */}
        <div className="flex justify-between items-center text-sm mb-6 text-gray-500 border-b border-gray-100 pb-4">
          <p>{formattedDate}</p>
          <p>
            Source:{" "}
            <span className="font-semibold text-gray-800">
              {post?.source || "Unknown"}
            </span>
          </p>
        </div>

        {/* Categories */}
        <div className="mb-6 flex flex-wrap gap-2">
          {post?.categories?.map((category) => (
            <span
              key={category}
              className="bg-blue-100 text-blue-600 text-xs font-semibold px-2.5 py-0.5 rounded"
            >
              {category}
            </span>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-4 leading-7">
          <p className="text-lg font-medium text-black leading-relaxed">
            {post?.snippet}
          </p>
          <p className="text-gray-700">{post?.description}</p>

          <p className="text-gray-400 italic border-t border-gray-100 pt-4 mt-4">
            Note: You can save this news to your wishlist.
          </p>
        </div>
      </article>
    </section>
  );
};

export default NewsDetailsPage;
