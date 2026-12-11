"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function MyBookingsScreen() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [tab, setTab] = useState<"upcoming" | "completed" | "cancelled">("upcoming");
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .eq("status", tab)
      .order("created_at", { ascending: false });
    if (data) setBookings(data);
    setLoading(false);
  };

  useEffect(() => {
    loadBookings();
  }, [tab]);

  const handleCancel = async (id: string) => {
    await supabase
      .from("bookings")
      .update({ status: "cancelled", status_badge: "Cancelled by Player" })
      .eq("id", id);
    loadBookings();
  };

  return (
    <div className="flex flex-col w-full px-margin pt-space-md pb-28">
      <div className="flex items-center justify-between mb-space-md">
        <div>
          <h1 className="font-headline-md text-headline-md text-primary font-bold tracking-tight">
            My Bookings
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Manage your upcoming and past turf matches
          </p>
        </div>
        <span className="px-3 py-1 bg-secondary-fixed/30 text-secondary font-label-sm rounded-full font-bold">
          {bookings.length} {tab}
        </span>
      </div>

      {/* Tab Filter */}
      <div className="p-1 bg-surface-container-low rounded-2xl flex items-center gap-1 mb-space-md">
        {(["upcoming", "completed", "cancelled"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 text-center rounded-xl font-label-sm capitalize cursor-pointer ${
              tab === t
                ? "bg-surface-container-lowest text-primary font-semibold shadow-sm"
                : "text-on-surface-variant font-medium"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center py-10 text-on-surface-variant">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-2xl p-6 text-center shadow-sm">
          <p className="font-label-md text-primary">No {tab} bookings found</p>
          <Link
            href="/venues"
            className="mt-3 inline-block px-5 py-2.5 rounded-full bg-secondary text-on-secondary font-label-sm font-semibold"
          >
            Explore Turfs
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-surface-container-lowest rounded-2xl p-space-md shadow-md border border-surface-container flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-caption font-bold uppercase tracking-wider">
                  {b.status_badge}
                </span>
                <span className="font-caption text-caption text-on-surface-variant font-semibold">
                  Ref: {b.id} • PIN: {b.qr_passcode}
                </span>
              </div>

              <div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-primary">
                  {b.venue_name}
                </h3>
                <p className="font-body-md text-body-md text-secondary font-medium">{b.pitch}</p>
                <p className="font-caption text-caption text-on-surface-variant mt-0.5">
                  {b.address}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 p-3 bg-surface-container-low rounded-xl text-caption">
                <div>
                  <span className="text-on-surface-variant">Date:</span>
                  <p className="font-semibold text-primary">{b.date}</p>
                </div>
                <div>
                  <span className="text-on-surface-variant">Time:</span>
                  <p className="font-semibold text-primary">{b.time_slot}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-label-md text-label-md font-bold text-primary">
                  ₹{b.total_amount} Paid
                </span>
                <div className="flex items-center gap-2">
                  {b.status === "upcoming" && (
                    <button
                      onClick={() => handleCancel(b.id)}
                      className="px-3 py-2 rounded-full bg-error-container text-on-error-container font-caption font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                  <Link
                    href={`/booking/confirmed/${b.id}`}
                    className="px-4 py-2 rounded-full bg-secondary text-on-secondary font-label-sm font-semibold shadow-sm"
                  >
                    View Pass &amp; QR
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
