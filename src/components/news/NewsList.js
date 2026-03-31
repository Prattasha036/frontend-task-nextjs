"use client";

import { fetchNews } from "@/lib/fetchNews";
import { useEffect, useState } from "react";
import NewsCard from "../ui/shared/NewsCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function NewsList() {
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // Pagination 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; 

  useEffect(() => {
    const getNews = async () => {
      const data = await fetchNews(category, search);
      setNews(data);
      setCurrentPage(1); 
    };
    getNews();
  }, [category, search]);

  // Pagination calculation
  const totalPages = Math.ceil(news.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentNews = news.slice(indexOfFirstItem, indexOfLastItem);

  // Page change handler
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-12 mb-8">
        <SearchBar onSearch={setSearch} />
        <CategoryFilter onCategoryChange={setCategory} />
      </div>

      {/* News Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
        {currentNews.length > 0 ? (
          currentNews.map((item) => <NewsCard key={item?._id} item={item} />)
        ) : (
          <p className="col-span-full text-center text-gray-500 py-10">
            No News Found.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12 pb-10">
          {/* Previous Button */}
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-slate-200 bg-white px-4 py-2 hover:bg-slate-100 disabled:opacity-50 disabled:pointer-events-none transition-colors shadow-sm"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {[...Array(totalPages)].map((_, index) => {
              const pageNum = index + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => paginate(pageNum)}
                  className={`h-10 w-10 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors ${
                    currentPage === pageNum
                      ? "bg-slate-900 text-white shadow-md"
                      : "border border-transparent hover:bg-slate-100 text-slate-700"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-slate-200 bg-white px-4 py-2 hover:bg-slate-100 disabled:opacity-50 disabled:pointer-events-none transition-colors shadow-sm"
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </button>
        </div>
      )}
    </div>
  );
}
