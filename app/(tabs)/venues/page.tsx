"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function FacilityListingScreen() {
  const router = useRouter();
  const [venues, setVenues] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>(["chamundi-premier"]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVenues() {
      const { data } = await supabase
        .from("venues")
        .select("*")
        .order("distance_km", { ascending: true });
      if (data) setVenues(data);
      setLoading(false);
    }
    fetchVenues();
  }, []);

  const toggleFav = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col w-full">
      {/* Sub-Header */}
      <div className="flex flex-col gap-space-xs px-margin pt-space-sm pb-space-xs bg-surface-container-lowest">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <button
              onClick={() => router.back()}
              aria-label="Go Back"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary-container active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <h1 className="font-headline-sm text-headline-sm text-primary-container tracking-tight">
                Sports Grounds
              </h1>
              <span className="font-caption text-caption text-on-surface-variant">
                Moodbidri &amp; Mangalore
              </span>
            </div>
          </div>
          <div className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container-high rounded-full">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-label-sm text-label-sm text-primary font-semibold">
              {venues.length} Venues
            </span>
          </div>
        </div>
      </div>

      {/* Facility Cards Container */}
      <div className="flex flex-col gap-space-md px-margin pt-space-md pb-space-lg">
        {loading ? (
          <p className="text-center py-10 text-on-surface-variant">Loading live venues...</p>
        ) : (
          venues.map((venue) => {
            const isFav = favorites.includes(venue.id);
            const coverImg = venue.images?.[0] || "";
            const badgeLabel = venue.is_fast_book
              ? "Fast Book"
              : venue.is_fifa_certified
              ? "FIFA Cert"
              : venue.is_top_rated
              ? "Top Rated"
              : venue.is_cafe_on_site
              ? "Cafe on Site"
              : "Verified";

            return (
              <div
                key={venue.id}
                onClick={() => router.push(`/venues/${venue.id}`)}
                className="relative flex gap-space-md p-space-md bg-surface-container-lowest rounded-xl shadow-[0_4px_16px_rgba(11,27,58,0.08)] active:bg-surface-container-low transition-colors cursor-pointer"
              >
                <div className="relative w-[100px] h-[100px] rounded-xl overflow-hidden shrink-0 bg-surface-container-high">
                  <img alt={venue.name} className="w-full h-full object-cover" src={coverImg} />
                  <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-primary-container/85 backdrop-blur-sm text-on-primary font-caption text-[10px] leading-tight flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[10px] text-secondary-fixed">
                      bolt
                    </span>
                    <span>{badgeLabel}</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between flex-1 min-w-0 pr-6">
                  <div className="flex flex-col">
                    <h2 className="font-headline-sm text-headline-sm text-primary-container truncate font-bold">
                      {venue.name}
                    </h2>
                    <span className="font-caption text-caption text-on-surface-variant truncate mt-0.5">
                      {venue.sport_type} • {venue.area}
                    </span>
                    <div className="flex items-center gap-space-xs text-on-surface-variant mt-1">
                      <span className="material-symbols-outlined text-[13px] text-secondary">
                        location_on
                      </span>
                      <span className="font-caption text-caption font-medium text-primary">
                        {venue.distance_km} km away
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 mt-1.5">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-50 text-amber-900">
                        <span
                          className="material-symbols-outlined text-[12px] text-amber-500"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                        <span className="font-label-sm text-[11px] font-bold">
                          {venue.rating}
                        </span>
                      </div>
                      <span className="font-caption text-caption text-on-surface-variant">
                        ({venue.review_count})
                      </span>
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full ml-auto bg-secondary-fixed/40 text-on-secondary-fixed-variant">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        <span className="font-caption text-[10px] font-semibold">
                          {venue.status_text}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="font-headline-sm text-headline-sm font-bold text-primary-container">
                        ₹{venue.price_per_hour}
                      </span>
                      <span className="font-caption text-caption text-on-surface-variant">
                        / hr
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Add to Wishlist"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFav(venue.id);
                  }}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-surface flex items-center justify-center shadow-sm active:scale-90 transition-all cursor-pointer ${
                    isFav ? "text-error" : "text-outline"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: isFav ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    favorite
                  </span>
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
