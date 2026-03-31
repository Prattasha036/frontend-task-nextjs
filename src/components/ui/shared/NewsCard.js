"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../button";
import { Skeleton } from "@/components/ui/skeleton"; 

export default function NewsCard({ item }) {
  if (!item) {
   
    return (
      <div className="border p-4 rounded-md shadow-md flex flex-col h-full">
        <Skeleton className="h-56 w-full mb-5 rounded" />
        <Skeleton className="h-6 w-3/4 mb-3" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-10 w-full mt-auto" />
      </div>
    );
  }

  // Normal NewsCard
  return (
    <div className="border p-4 rounded-md shadow-md flex flex-col h-full">
      {/* Image */}
      <div className="relative rounded overflow-hidden md:h-56 mb-5">
        <Link href={`/news/${item._id}`}>
          <Image
            src={item.imageUrl}
            width={500}
            height={500}
            alt="news Image"
            className="w-full md:h-56 rounded hover:scale-105 cursor-pointer transition-all duration-200"
          />
        </Link>
      </div>

      {/* Content */}
      <h2 className="text-xl font-semibold my-3 line-clamp-1">{item.title}</h2>
      <p className="mb-4 line-clamp-2">{item.description}</p>

      <div className="mt-auto">
        <Link href={`/news/${item._id}`}>
          <Button className="w-full">Read More</Button>
        </Link>
      </div>
    </div>
  );
}
