import { createClient } from "@supabase/supabase-js";
import { VENUES, INITIAL_BOOKINGS, Venue, Booking } from "@/lib/mockData";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;

// ============================================================================
// Database Services with Fallbacks for Zero Downtime
// ============================================================================

/**
 * Fetch all venues from Supabase, with automatic fallback to mock data
 */
export async function fetchVenues(): Promise<Venue[]> {
  try {
    const { data, error } = await supabase
      .from("venues")
      .select("*")
      .order("rating", { ascending: false });

    if (error || !data || data.length === 0) {
      return VENUES;
    }

    return data.map((v: any) => ({
      id: v.id,
      name: v.name,
      sportType: v.sport_type || v.sportType,
      sportCategories: v.sport_categories || v.sportCategories || [],
      area: v.area,
      fullAddress: v.full_address || v.fullAddress,
      distanceKm: Number(v.distance_km ?? v.distanceKm ?? 1.2),
      rating: Number(v.rating ?? 4.8),
      reviewCount: Number(v.review_count ?? v.reviewCount ?? 0),
      pricePerHour: Number(v.price_per_hour ?? v.pricePerHour ?? 700),
      images: Array.isArray(v.images) && v.images.length > 0 ? v.images : [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC6VewcbJl_Lmk33VydVwJvn-r5lKiDCUxAtb7s62BNFud6sM01ihX-vTC1fSMlm1AKvL85ryS-WtLIolzseSojxEPjweWC5zRLfDrxTBtX3qBNYM_hYdi8HQNNhbToNCy2wvLG5QcEtI5a120-ZPCkAby3ayanN9Xff4SksKnUSwxIVa2ROescRJbOy_htjRjrwOkLO_yMgSasxCkJHMxWhFaMGJjyn-UPXRnV4ACehHAoAbCmdxvN"
      ],
      statusText: v.status_text || v.statusText || "Available Today",
      statusType: v.status_type || v.statusType || "available",
      badge: v.badge,
      isFastBook: v.is_fast_book ?? v.isFastBook,
      isFifaCertified: v.is_fifa_certified ?? v.isFifaCertified,
      isTopRated: v.is_top_rated ?? v.isTopRated,
      isCafeOnSite: v.is_cafe_on_site ?? v.isCafeOnSite,
      description: v.description || "",
      pitchDetails: v.pitch_details || v.pitchDetails || "Pitch A",
      amenities: v.amenities || [],
      openingHours: v.opening_hours || v.openingHours || "Mon - Sun: 06:00 AM - 11:30 PM",
      openingDays: v.opening_days || v.openingDays || "All 7 Days",
      featuredReview: v.featured_review || v.featuredReview || {
        author: "Guest Player",
        avatar: "",
        sportTag: "Football",
        timeAgo: "Recently",
        rating: 5,
        text: "Great turf facility!",
      },
      mapCoordinatesText: v.map_coordinates_text || v.mapCoordinatesText || v.area,
    }));
  } catch (err) {
    console.warn("Using offline mock venues fallback:", err);
    return VENUES;
  }
}

/**
 * Fetch a single venue by ID
 */
export async function fetchVenueById(id: string): Promise<Venue> {
  try {
    const { data, error } = await supabase
      .from("venues")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return VENUES.find((v) => v.id === id) || VENUES[0];
    }

    const v = data;
    return {
      id: v.id,
      name: v.name,
      sportType: v.sport_type || v.sportType,
      sportCategories: v.sport_categories || v.sportCategories || [],
      area: v.area,
      fullAddress: v.full_address || v.fullAddress,
      distanceKm: Number(v.distance_km ?? v.distanceKm ?? 1.2),
      rating: Number(v.rating ?? 4.8),
      reviewCount: Number(v.review_count ?? v.reviewCount ?? 0),
      pricePerHour: Number(v.price_per_hour ?? v.pricePerHour ?? 700),
      images: Array.isArray(v.images) && v.images.length > 0 ? v.images : [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC6VewcbJl_Lmk33VydVwJvn-r5lKiDCUxAtb7s62BNFud6sM01ihX-vTC1fSMlm1AKvL85ryS-WtLIolzseSojxEPjweWC5zRLfDrxTBtX3qBNYM_hYdi8HQNNhbToNCy2wvLG5QcEtI5a120-ZPCkAby3ayanN9Xff4SksKnUSwxIVa2ROescRJbOy_htjRjrwOkLO_yMgSasxCkJHMxWhFaMGJjyn-UPXRnV4ACehHAoAbCmdxvN"
      ],
      statusText: v.status_text || v.statusText || "Available Today",
      statusType: v.status_type || v.statusType || "available",
      badge: v.badge,
      isFastBook: v.is_fast_book ?? v.isFastBook,
      isFifaCertified: v.is_fifa_certified ?? v.isFifaCertified,
      isTopRated: v.is_top_rated ?? v.isTopRated,
      isCafeOnSite: v.is_cafe_on_site ?? v.isCafeOnSite,
      description: v.description || "",
      pitchDetails: v.pitch_details || v.pitchDetails || "Pitch A",
      amenities: v.amenities || [],
      openingHours: v.opening_hours || v.openingHours || "Mon - Sun: 06:00 AM - 11:30 PM",
      openingDays: v.opening_days || v.openingDays || "All 7 Days",
      featuredReview: v.featured_review || v.featuredReview || {
        author: "Guest Player",
        avatar: "",
        sportTag: "Football",
        timeAgo: "Recently",
        rating: 5,
        text: "Great turf facility!",
      },
      mapCoordinatesText: v.map_coordinates_text || v.mapCoordinatesText || v.area,
    };
  } catch {
    return VENUES.find((v) => v.id === id) || VENUES[0];
  }
}

/**
 * Fetch bookings
 */
export async function fetchUserBookings(userEmailOrPhone?: string): Promise<Booking[]> {
  try {
    let query = supabase.from("bookings").select("*").order("created_at", { ascending: false });
    if (userEmailOrPhone) {
      query = query.or(`email.eq.${userEmailOrPhone},phone.eq.${userEmailOrPhone}`);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return INITIAL_BOOKINGS;
    }

    return data.map((b: any) => ({
      id: b.id,
      venueId: b.venue_id || b.venueId,
      venueName: b.venue_name || b.venueName,
      pitch: b.pitch,
      sport: b.sport,
      date: b.date,
      timeSlot: b.time_slot || b.timeSlot,
      durationHours: Number(b.duration_hours || b.durationHours || 1),
      address: b.address,
      totalAmount: Number(b.total_amount || b.totalAmount || 0),
      status: b.status || "upcoming",
      statusBadge: b.status_badge || b.statusBadge || "Confirmed",
      paymentMethod: b.payment_method || b.paymentMethod || "UPI",
      qrPasscode: b.qr_passcode || b.qrPasscode || "1234",
      image: b.image || "https://lh3.googleusercontent.com/aida-public/AB6AXuDXQiEwNd77VqW74_L_utRwQD5xQEfD3mcuzX__DAvSNYejA0Et3iRs4JzH_4g0pPp2fiHcx92MWXPJTgoOvG0iuc9JYZU7mgD-pXjgE6TJitlmKdSN_zUn71ABbrEve5U8H4YLuGipwY2rrRlZO0sr_y-snm8K5i0gtg0PCW5hjHJHb-XmobqeaGudZQGOlFxgN5FO1KDWD4nE045y0-Gxx5t79QU_tPgL-YXW7-TEzzSfueSU2q5B",
      leadPlayerName: b.lead_player_name || b.leadPlayerName || "Guest Player",
      phone: b.phone || "+91 98765 43210",
      email: b.email || "guest@sportspace.com",
      notes: b.notes,
    }));
  } catch {
    return INITIAL_BOOKINGS;
  }
}

/**
 * Save a new booking
 */
export async function createBookingInDb(booking: Booking, userId?: string | null): Promise<{ success: boolean; data?: Booking; error?: string }> {
  try {
    const payload = {
      id: booking.id,
      user_id: userId || null,
      venue_id: booking.venueId,
      venue_name: booking.venueName,
      pitch: booking.pitch,
      sport: booking.sport,
      date: booking.date,
      time_slot: booking.timeSlot,
      duration_hours: booking.durationHours,
      address: booking.address,
      total_amount: booking.totalAmount,
      status: booking.status,
      status_badge: booking.statusBadge,
      payment_method: booking.paymentMethod,
      qr_passcode: booking.qrPasscode,
      image: booking.image,
      lead_player_name: booking.leadPlayerName,
      phone: booking.phone,
      email: booking.email,
      notes: booking.notes || null,
    };

    const { data, error } = await supabase.from("bookings").insert(payload).select().single();
    if (error) {
      console.warn("Supabase booking insert warning:", error.message);
      // Even if database has not had schema run yet, booking succeeded in state
      return { success: true, data: booking };
    }
    return { success: true, data: booking };
  } catch (err: any) {
    console.warn("Booking fallback to memory:", err?.message);
    return { success: true, data: booking };
  }
}

/**
 * Cancel a booking
 */
export async function cancelBookingInDb(bookingId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from("bookings")
      .update({ status: "cancelled", status_badge: "Cancelled" })
      .eq("id", bookingId);

    return !error;
  } catch {
    return false;
  }
}

// ============================================================================
// Player Registration (Beginner Form) & Phone + Name Login
// ============================================================================

export interface PlayerAccount {
  fullName: string;
  phone: string;
  email: string;
  favoriteSport: string;
  city: string;
}

const REGISTERED_USERS_KEY = "sportspace_registered_users";

export function normalizePhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

export function formatIndianPhone(phone: string): string {
  const tenDigits = normalizePhoneDigits(phone);
  if (tenDigits.length !== 10) return phone.trim();
  return `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`;
}

function getPhoneVariants(tenDigits: string): string[] {
  return [formatIndianPhone(tenDigits), tenDigits, `+91${tenDigits}`];
}

function isMissingPlayersTableError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  return (
    err.code === "PGRST205" ||
    Boolean(err.message && err.message.includes("public.players")) ||
    Boolean(err.message && err.message.includes("schema cache"))
  );
}

function getLocalRegisteredUsers(): PlayerAccount[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    return raw ? (JSON.parse(raw) as PlayerAccount[]) : [];
  } catch {
    return [];
  }
}

function saveLocalRegisteredUser(player: PlayerAccount) {
  if (typeof window === "undefined") return;
  const existing = getLocalRegisteredUsers();
  const norm = normalizePhoneDigits(player.phone);
  const filtered = existing.filter((u) => normalizePhoneDigits(u.phone) !== norm);
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([player, ...filtered]));
}

export function persistActiveSession(player: PlayerAccount) {
  if (typeof window === "undefined") return;
  localStorage.setItem("sportspace_auth_status", "authenticated");
  localStorage.setItem("sportspace_user_name", player.fullName);
  localStorage.setItem("sportspace_user_phone", player.phone);
  localStorage.setItem("sportspace_user_email", player.email || "player@sportspace.com");
  localStorage.setItem("sportspace_user_sport", player.favoriteSport || "Football");
  localStorage.setItem("sportspace_user_city", player.city || "Mangaluru, Karnataka");
}

export async function registerPlayer(
  input: PlayerAccount
): Promise<{ success: boolean; player?: PlayerAccount; error?: string; alreadyExists?: boolean }> {
  const cleanName = normalizeName(input.fullName);
  const tenDigits = normalizePhoneDigits(input.phone);

  if (cleanName.length < 2) {
    return { success: false, error: "Please enter your full name (at least 2 characters)." };
  }
  if (tenDigits.length !== 10) {
    return { success: false, error: "Please enter a valid 10-digit mobile number." };
  }

  const formattedPhone = formatIndianPhone(tenDigits);
  const phoneVariants = getPhoneVariants(tenDigits);
  const player: PlayerAccount = {
    fullName: cleanName,
    phone: formattedPhone,
    email: input.email.trim() || `${cleanName.toLowerCase().replace(/\s+/g, ".")}@sportspace.com`,
    favoriteSport: input.favoriteSport || "Football",
    city: input.city.trim() || "Mangaluru, Karnataka",
  };

  // 1. Check & insert in Supabase `players` table so the account persists across devices/sessions
  try {
    const { data: existingRemote, error: selectError } = await supabase
      .from("players")
      .select("id, phone, full_name")
      .in("phone", phoneVariants)
      .limit(1);

    if (isMissingPlayersTableError(selectError)) {
      return {
        success: false,
        error:
          "Supabase table 'public.players' is not created yet. Please run the players SQL in Supabase SQL Editor so accounts save across devices.",
      };
    }

    if (selectError) {
      return {
        success: false,
        error: `Unable to verify registration in Supabase: ${selectError.message}`,
      };
    }

    if (existingRemote && existingRemote.length > 0) {
      return {
        success: false,
        alreadyExists: true,
        error: "This mobile number is already registered. Please log in with your name and phone number.",
      };
    }

    const { error: insertError } = await supabase.from("players").insert({
      full_name: player.fullName,
      phone: player.phone,
      email: player.email,
      favorite_sport: player.favoriteSport,
      city: player.city,
    });

    if (isMissingPlayersTableError(insertError)) {
      return {
        success: false,
        error:
          "Supabase table 'public.players' is not created yet. Please run the players SQL in Supabase SQL Editor.",
      };
    }

    if (insertError) {
      if (insertError.code === "23505") {
        return {
          success: false,
          alreadyExists: true,
          error: "This mobile number is already registered. Please log in with your name and phone number.",
        };
      }
      return {
        success: false,
        error: `Registration failed: ${insertError.message}`,
      };
    }
  } catch (err: any) {
    return {
      success: false,
      error: `Network error connecting to Supabase: ${err?.message || "Please try again."}`,
    };
  }

  saveLocalRegisteredUser(player);
  persistActiveSession(player);
  return { success: true, player };
}

export async function loginPlayerWithNameAndPhone(
  fullName: string,
  phone: string
): Promise<{ success: boolean; player?: PlayerAccount; error?: string; notFound?: boolean }> {
  const cleanName = normalizeName(fullName);
  const tenDigits = normalizePhoneDigits(phone);

  if (cleanName.length < 2) {
    return { success: false, error: "Please enter your registered name." };
  }
  if (tenDigits.length !== 10) {
    return { success: false, error: "Please enter a valid 10-digit mobile number." };
  }

  const phoneVariants = getPhoneVariants(tenDigits);
  let tableMissing = false;

  // 1. Check Supabase `players` table first (works across all windows & devices)
  try {
    const { data: remotePlayers, error } = await supabase
      .from("players")
      .select("*")
      .in("phone", phoneVariants);

    if (isMissingPlayersTableError(error)) {
      tableMissing = true;
    } else if (!error && remotePlayers && remotePlayers.length > 0) {
      const exactMatch = remotePlayers.find(
        (record: any) => normalizeName(record.full_name || "").toLowerCase() === cleanName.toLowerCase()
      );

      if (!exactMatch) {
        return {
          success: false,
          error: "The name does not match the registered account for this phone number.",
        };
      }

      const player: PlayerAccount = {
        fullName: exactMatch.full_name,
        phone: exactMatch.phone,
        email: exactMatch.email || "",
        favoriteSport: exactMatch.favorite_sport || "Football",
        city: exactMatch.city || "Mangaluru, Karnataka",
      };
      saveLocalRegisteredUser(player);
      persistActiveSession(player);
      return { success: true, player };
    }
  } catch (err) {
    console.info("Supabase login fallback to local registry:", err);
  }

  // 2. Fallback check in localStorage registered users (and sync to Supabase if table exists)
  const localUsers = getLocalRegisteredUsers();
  const matchedByPhone = localUsers.find((u) => normalizePhoneDigits(u.phone) === tenDigits);

  if (matchedByPhone) {
    if (normalizeName(matchedByPhone.fullName).toLowerCase() !== cleanName.toLowerCase()) {
      return {
        success: false,
        error: "The name does not match the registered account for this phone number.",
      };
    }

    if (!tableMissing) {
      try {
        await supabase.from("players").upsert(
          {
            full_name: matchedByPhone.fullName,
            phone: formatIndianPhone(tenDigits),
            email: matchedByPhone.email,
            favorite_sport: matchedByPhone.favoriteSport,
            city: matchedByPhone.city,
          },
          { onConflict: "phone" }
        );
      } catch {}
    }

    persistActiveSession(matchedByPhone);
    return { success: true, player: matchedByPhone };
  }

  if (tableMissing) {
    return {
      success: false,
      error:
        "Supabase table 'public.players' is not created yet. Please run the players SQL in Supabase SQL Editor, then Sign Up.",
    };
  }

  return {
    success: false,
    notFound: true,
    error: "No account found with this name and phone number. New to SportSpace? Please Sign Up first.",
  };
}

export async function updatePlayerProfileInDb(
  previousPhone: string,
  updates: { fullName: string; phone: string; email: string }
): Promise<void> {
  const prevTenDigits = normalizePhoneDigits(previousPhone);
  const newFormattedPhone = formatIndianPhone(updates.phone);
  const cleanName = normalizeName(updates.fullName);

  try {
    await supabase
      .from("players")
      .update({
        full_name: cleanName,
        phone: newFormattedPhone,
        email: updates.email.trim(),
        updated_at: new Date().toISOString(),
      })
      .in("phone", getPhoneVariants(prevTenDigits));
  } catch (err) {
    console.info("Profile DB sync note:", err);
  }
}
