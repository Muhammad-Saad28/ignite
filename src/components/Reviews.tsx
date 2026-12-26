"use client";

import React, { useEffect, useState } from "react";
import { Star, MessageSquarePlus } from "lucide-react";

interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  quote: string;
  createdAt: string;
}

const REVIEWS_STORAGE_KEY = "ignite_reviews_v1";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setReviews(parsed);
        }
      }
    } catch {
      // Ignore malformed localStorage data
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews, isHydrated]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newReview: Review = {
      id: `${Date.now()}`,
      name: name.trim(),
      city: city.trim() || "Verified Customer",
      rating,
      quote: quote.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setName("");
    setCity("");
    setRating(5);
    setQuote("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="reviews" className="bg-[#F5EBDD] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
            Customer Feedback
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#321B12] sm:text-4xl">
            Customer Reviews
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#321B12]/80 sm:text-base">
            Share your experience with IGNITE Wood Fire Retardant. Submitted
            reviews appear below immediately.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Add Review Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#D8C2A5] bg-white/75 p-6 shadow-xs sm:p-8"
            >
              <div className="flex items-center gap-2 text-[#321B12]">
                <MessageSquarePlus className="h-5 w-5 text-[#F05A28]" />
                <h3 className="font-display text-lg font-bold">
                  Write a Review
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-bold tracking-wider text-[#321B12] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Mahmood"
                    className="mt-1.5 w-full rounded-xl border border-[#D8C2A5] bg-white px-4 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#F05A28]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-city"
                    className="block text-xs font-bold tracking-wider text-[#321B12] uppercase"
                  >
                    City (Optional)
                  </label>
                  <input
                    id="review-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Karachi, Lahore"
                    className="mt-1.5 w-full rounded-xl border border-[#D8C2A5] bg-white px-4 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#F05A28]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-bold tracking-wider text-[#321B12] uppercase">
                    Rating *
                  </span>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        className="rounded-md p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= rating
                              ? "fill-[#F05A28] text-[#F05A28]"
                              : "text-[#D8C2A5]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-text"
                    className="block text-xs font-bold tracking-wider text-[#321B12] uppercase"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="review-text"
                    required
                    rows={3}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share how you used IGNITE..."
                    className="mt-1.5 w-full rounded-xl border border-[#D8C2A5] bg-white px-4 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#F05A28]"
                  />
                </div>

                {submitted && (
                  <p className="rounded-xl bg-[#F05A28]/10 px-3.5 py-2 text-xs font-semibold text-[#F05A28]">
                    Thank you! Your review has been posted.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F05A28] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-all hover:bg-[#d94d1e] active:scale-[0.99]"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>

          {/* Submitted Reviews List */}
          <div className="lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#D8C2A5] bg-white/40 p-8 text-center">
                <Star className="h-8 w-8 text-[#D8C2A5]" />
                <p className="font-display mt-3 text-lg font-bold text-[#321B12]">
                  No reviews yet
                </p>
                <p className="mt-1 max-w-sm text-sm text-[#321B12]/70">
                  Be the first to share your experience with IGNITE Wood Fire
                  Retardant using the form.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#D8C2A5] bg-white/80 p-6 shadow-xs"
                  >
                    <div>
                      <div
                        className="flex items-center gap-1 text-[#F05A28]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#111111]/90">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#D8C2A5]/70 pt-3">
                      <div>
                        <p className="font-display text-sm font-bold text-[#321B12]">
                          {review.name}
                        </p>
                        <p className="text-xs text-[#321B12]/65">
                          {review.city}
                        </p>
                      </div>
                      <span className="text-[11px] text-[#321B12]/50">
                        {review.createdAt}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
