"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerPlayer, loginPlayerWithNameAndPhone } from "@/lib/supabase";

const SPORT_OPTIONS = ["Football", "Box Cricket", "Badminton", "Basketball", "Tennis"];

export default function LoginSignUpScreen() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"login" | "signup">("signup");

    // Returning user login fields (only Phone Number & Name)
    const [loginName, setLoginName] = useState("");
    const [loginPhone, setLoginPhone] = useState("");

    // New beginner signup form fields
    const [signupName, setSignupName] = useState("");
    const [signupPhone, setSignupPhone] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupSport, setSignupSport] = useState("Football");
    const [signupCity, setSignupCity] = useState("Mangaluru, Karnataka");

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [suggestSwitchTab, setSuggestSwitchTab] = useState<"login" | "signup" | null>(null);

    // If user has previously registered/used the app on this device, default to Login tab
    useEffect(() => {
        if (typeof window !== "undefined") {
            const registered = localStorage.getItem("sportspace_registered_users");
            if (registered) {
                try {
                    const list = JSON.parse(registered);
                    if (Array.isArray(list) && list.length > 0) {
                        setActiveTab("login");
                    }
                } catch {}
            }
        }
    }, []);

    const switchTab = (tab: "login" | "signup") => {
        setActiveTab(tab);
        setErrorMsg(null);
        setSuggestSwitchTab(null);
    };

    const handleSignupSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg(null);
        setSuggestSwitchTab(null);
        setLoading(true);

        try {
            const result = await registerPlayer({
                fullName: signupName,
                phone: signupPhone,
                email: signupEmail,
                favoriteSport: signupSport,
                city: signupCity,
            });

            if (!result.success) {
                setErrorMsg(result.error || "Unable to complete sign up. Please check your details.");
                if (result.alreadyExists) {
                    setSuggestSwitchTab("login");
                }
                return;
            }

            router.push("/home");
        } finally {
            setLoading(false);
        }
    };

    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg(null);
        setSuggestSwitchTab(null);
        setLoading(true);

        try {
            const result = await loginPlayerWithNameAndPhone(loginName, loginPhone);

            if (!result.success) {
                setErrorMsg(result.error || "Invalid name or phone number.");
                if (result.notFound) {
                    setSuggestSwitchTab("signup");
                }
                return;
            }

            router.push("/home");
        } finally {
            setLoading(false);
        }
    };

    const handleQuickSwitchWithValues = () => {
        if (suggestSwitchTab === "signup") {
            setSignupName(loginName);
            setSignupPhone(loginPhone);
            switchTab("signup");
        } else if (suggestSwitchTab === "login") {
            setLoginName(signupName);
            setLoginPhone(signupPhone);
            switchTab("login");
        }
    };

    return (
        <main className="flex flex-col relative w-full bg-surface flex-grow min-h-screen">
            <div className="flex flex-col w-full relative flex-grow">
                {/* Dynamic Athletic Graphic Banner Hero */}
                <div className="relative w-full bg-primary-container overflow-hidden pt-8 pb-10 px-margin flex flex-col justify-between">
                    {/* Abstract turf line styling & floodlight beam ambiance */}
                    <div className="absolute inset-0 opacity-15 pointer-events-none">
                        <svg className="w-full h-full object-cover" fill="none" viewBox="0 0 390 220" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="195" cy="180" r="110" stroke="#6BFF8F" strokeDasharray="6 6" strokeWidth="2" />
                            <path d="M-20 60 L410 160" stroke="#6BFF8F" strokeWidth="1.5" />
                            <path d="M70 -10 L150 240" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
                            <path d="M310 -20 L240 230" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
                            <circle cx="90" cy="100" fill="#6BFF8F" r="3" />
                            <circle cx="300" cy="80" fill="#6BFF8F" r="4" />
                        </svg>
                    </div>

                    {/* Sport illustration backdrop */}
                    <div className="absolute -right-4 -bottom-2 w-52 h-44 opacity-25 pointer-events-none">
                        <svg fill="none" viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
                            <path d="M40 140 L55 95 L75 85 L90 55 L80 40 L88 32 C88 32 98 42 92 52 L105 75 L85 92 L75 140 Z" fill="#6BFF8F" />
                            <circle cx="82" cy="24" fill="#6BFF8F" r="8" />
                            <circle cx="48" cy="144" fill="#FFFFFF" r="7" />
                            <path d="M140 135 L135 100 L145 78 L138 52 L148 40 L156 46 L148 62 L158 85 L150 135 Z" fill="#FFFFFF" />
                            <circle cx="152" cy="30" fill="#FFFFFF" r="8" />
                            <rect fill="#6BFF8F" height="42" transform="rotate(25 156 44)" width="6" x="156" y="44" />
                        </svg>
                    </div>

                    {/* Header Branding */}
                    <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <img
                                alt="SportSpace Logo"
                                className="w-9 h-9 object-contain rounded-lg shadow-sm"
                                src="/logo.png"
                            />
                            <span className="font-headline-md text-headline-md text-on-primary tracking-tight">SportSpace</span>
                        </div>
                        <div className="flex items-center gap-1 bg-surface-container-lowest/10 backdrop-blur-md px-2.5 py-1 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse" />
                            <span className="font-caption text-caption text-surface-variant font-medium">Turfs Live</span>
                        </div>
                    </div>

                    {/* Tagline & Visual Pill */}
                    <div className="relative z-10 mt-6">
                        <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-secondary-fixed bg-secondary-fixed/10 px-2.5 py-1 rounded-full mb-1.5">
                            <span className="material-symbols-outlined text-[14px]">sports_soccer</span>
                            Book. Play. Repeat.
                        </span>
                        <h1 className="font-headline-lg text-headline-lg text-on-primary font-bold tracking-tight">Own The Turf</h1>
                    </div>

                    {/* Segmented Control Toggle (Sign Up for New Beginners vs Login for Returning Users) */}
                    <div className="relative z-10 mt-5 p-1 bg-surface-container-highest/20 backdrop-blur-md rounded-full flex items-center">
                        <button
                            type="button"
                            onClick={() => switchTab("signup")}
                            className={`flex-1 py-2 text-center rounded-full font-label-md text-label-md transition-all duration-200 cursor-pointer ${
                                activeTab === "signup"
                                    ? "bg-surface-container-lowest text-primary-container shadow-sm font-semibold"
                                    : "text-primary-fixed-dim hover:text-on-primary"
                            }`}
                        >
                            Sign Up (New)
                        </button>
                        <button
                            type="button"
                            onClick={() => switchTab("login")}
                            className={`flex-1 py-2 text-center rounded-full font-label-md text-label-md transition-all duration-200 cursor-pointer ${
                                activeTab === "login"
                                    ? "bg-surface-container-lowest text-primary-container shadow-sm font-semibold"
                                    : "text-primary-fixed-dim hover:text-on-primary"
                            }`}
                        >
                            Login
                        </button>
                    </div>
                </div>

                {/* Main Card Container with Rounded Top Corners */}
                <div className="relative z-20 -mt-3 bg-surface-container-lowest rounded-t-3xl shadow-md px-margin pt-6 pb-8 flex flex-col flex-grow justify-between">
                    <div className="flex flex-col">
                        <div className="flex items-center justify-between">
                            <h2 className="font-headline-md text-headline-md text-primary-container font-semibold">
                                {activeTab === "signup" ? "Create Player Profile" : "Welcome Back, Player"}
                            </h2>
                            <span className="material-symbols-outlined text-secondary text-[24px]">
                                {activeTab === "signup" ? "person_add" : "verified_user"}
                            </span>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                            {activeTab === "signup"
                                ? "New to SportSpace? Fill in your beginner profile below to book turfs in seconds."
                                : "Already registered? Enter your name and phone number to continue."}
                        </p>

                        {/* Validation / Error Alert Box */}
                        {errorMsg && (
                            <div className="mt-4 p-3.5 rounded-2xl bg-error-container/70 border border-error/20 text-on-error-container text-xs flex flex-col gap-2">
                                <div className="flex items-start gap-2 font-medium">
                                    <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5 text-error">
                                        error
                                    </span>
                                    <span>{errorMsg}</span>
                                </div>
                                {suggestSwitchTab && (
                                    <button
                                        type="button"
                                        onClick={handleQuickSwitchWithValues}
                                        className="self-start mt-1 px-3 py-1.5 rounded-full bg-primary-container text-on-primary font-label-sm text-xs font-semibold hover:opacity-90 transition-all cursor-pointer flex items-center gap-1"
                                    >
                                        <span>
                                            {suggestSwitchTab === "signup"
                                                ? "Go to Sign Up Form"
                                                : "Switch to Login"}
                                        </span>
                                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                                    </button>
                                )}
                            </div>
                        )}

                        {activeTab === "signup" ? (
                            /* ========================================================
                             * SIGN UP FORM (For New Beginners)
                             * ======================================================== */
                            <form onSubmit={handleSignupSubmit} className="mt-5 flex flex-col gap-4">
                                {/* Full Name */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-label-sm text-label-sm text-primary-container font-medium">
                                        Full Name <span className="text-error">*</span>
                                    </label>
                                    <div className="h-12 rounded-xl flex items-center px-3 shadow-sm bg-surface-container-low/60 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-secondary/40 transition-all">
                                        <span className="material-symbols-outlined text-outline text-[20px] mr-2.5">
                                            person
                                        </span>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Enter your full name"
                                            value={signupName}
                                            onChange={(e) => setSignupName(e.target.value)}
                                            className="flex-1 bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Phone Number */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-label-sm text-label-sm text-primary-container font-medium">
                                        Mobile Number <span className="text-error">*</span>
                                    </label>
                                    <div className="h-12 rounded-xl flex items-center px-3 shadow-sm bg-surface-container-low/60 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-secondary/40 transition-all">
                                        <div className="flex items-center gap-1.5 pr-2.5">
                                            <div className="w-5 h-3.5 rounded-sm overflow-hidden flex flex-col justify-between shadow-xs">
                                                <span className="h-[33.3%] w-full bg-[#FF9933] block" />
                                                <span className="h-[33.3%] w-full bg-[#FFFFFF] flex items-center justify-center relative">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#000080] inline-block" />
                                                </span>
                                                <span className="h-[33.3%] w-full bg-[#128807] block" />
                                            </div>
                                            <span className="font-label-md text-label-md text-primary-container font-semibold">
                                                +91
                                            </span>
                                        </div>
                                        <span className="w-[1px] h-5 bg-outline-variant mr-3" />
                                        <input
                                            type="tel"
                                            required
                                            maxLength={15}
                                            inputMode="numeric"
                                            placeholder="98765 43210"
                                            value={signupPhone}
                                            onChange={(e) => {
                                                const digits = e.target.value.replace(/\D/g, "");
                                                setSignupPhone(digits.length > 10 ? digits.slice(-10) : digits);
                                            }}
                                            className="flex-1 bg-transparent font-body-lg text-body-lg text-on-surface placeholder:text-outline focus:outline-none tracking-wide"
                                        />
                                        <span className="material-symbols-outlined text-outline text-[20px]">
                                            smartphone
                                        </span>
                                    </div>
                                </div>

                                {/* Email Address */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-label-sm text-label-sm text-primary-container font-medium">
                                        Email Address <span className="text-on-surface-variant font-normal">(Optional)</span>
                                    </label>
                                    <div className="h-12 rounded-xl flex items-center px-3 shadow-sm bg-surface-container-low/60 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-secondary/40 transition-all">
                                        <span className="material-symbols-outlined text-outline text-[20px] mr-2.5">
                                            mail
                                        </span>
                                        <input
                                            type="email"
                                            placeholder="you@example.com"
                                            value={signupEmail}
                                            onChange={(e) => setSignupEmail(e.target.value)}
                                            className="flex-1 bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Favorite Sport Selector */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-label-sm text-label-sm text-primary-container font-medium">
                                        Favorite Sport
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {SPORT_OPTIONS.map((sport) => {
                                            const selected = signupSport === sport;
                                            return (
                                                <button
                                                    key={sport}
                                                    type="button"
                                                    onClick={() => setSignupSport(sport)}
                                                    className={`px-3 py-1.5 rounded-full font-label-sm text-xs transition-all cursor-pointer ${
                                                        selected
                                                            ? "bg-primary-container text-secondary-fixed font-semibold shadow-sm"
                                                            : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
                                                    }`}
                                                >
                                                    {sport}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* City / Area */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-label-sm text-label-sm text-primary-container font-medium">
                                        City / Preferred Area
                                    </label>
                                    <div className="h-12 rounded-xl flex items-center px-3 shadow-sm bg-surface-container-low/60 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-secondary/40 transition-all">
                                        <span className="material-symbols-outlined text-outline text-[20px] mr-2.5">
                                            location_on
                                        </span>
                                        <input
                                            type="text"
                                            placeholder="Mangaluru, Karnataka"
                                            value={signupCity}
                                            onChange={(e) => setSignupCity(e.target.value)}
                                            className="flex-1 bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Submit Sign Up */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="mt-2 w-full h-14 rounded-full bg-secondary-fixed-dim hover:bg-secondary text-primary-container font-label-md text-body-lg font-bold shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-75"
                                >
                                    {loading ? (
                                        <span className="material-symbols-outlined text-[22px] animate-spin">
                                            progress_activity
                                        </span>
                                    ) : (
                                        <>
                                            <span>Create Account &amp; Start Playing</span>
                                            <span className="material-symbols-outlined text-[20px] font-bold">
                                                arrow_forward
                                            </span>
                                        </>
                                    )}
                                </button>
                            </form>
                        ) : (
                            /* ========================================================
                             * LOGIN FORM (Returning Users: Phone Number & Name Only)
                             * ======================================================== */
                            <form onSubmit={handleLoginSubmit} className="mt-5 flex flex-col gap-4">
                                {/* Registered Full Name */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-label-sm text-label-sm text-primary-container font-medium">
                                        Registered Name <span className="text-error">*</span>
                                    </label>
                                    <div className="h-12 rounded-xl flex items-center px-3 shadow-sm bg-surface-container-low/60 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-secondary/40 transition-all">
                                        <span className="material-symbols-outlined text-outline text-[20px] mr-2.5">
                                            person
                                        </span>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Enter your registered name"
                                            value={loginName}
                                            onChange={(e) => setLoginName(e.target.value)}
                                            className="flex-1 bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Registered Phone Number */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-label-sm text-label-sm text-primary-container font-medium">
                                        Registered Phone Number <span className="text-error">*</span>
                                    </label>
                                    <div className="h-12 rounded-xl flex items-center px-3 shadow-sm bg-surface-container-low/60 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-secondary/40 transition-all">
                                        <div className="flex items-center gap-1.5 pr-2.5">
                                            <div className="w-5 h-3.5 rounded-sm overflow-hidden flex flex-col justify-between shadow-xs">
                                                <span className="h-[33.3%] w-full bg-[#FF9933] block" />
                                                <span className="h-[33.3%] w-full bg-[#FFFFFF] flex items-center justify-center relative">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#000080] inline-block" />
                                                </span>
                                                <span className="h-[33.3%] w-full bg-[#128807] block" />
                                            </div>
                                            <span className="font-label-md text-label-md text-primary-container font-semibold">
                                                +91
                                            </span>
                                        </div>
                                        <span className="w-[1px] h-5 bg-outline-variant mr-3" />
                                        <input
                                            type="tel"
                                            required
                                            maxLength={15}
                                            inputMode="numeric"
                                            placeholder="98765 43210"
                                            value={loginPhone}
                                            onChange={(e) => {
                                                const digits = e.target.value.replace(/\D/g, "");
                                                setLoginPhone(digits.length > 10 ? digits.slice(-10) : digits);
                                            }}
                                            className="flex-1 bg-transparent font-body-lg text-body-lg text-on-surface placeholder:text-outline focus:outline-none tracking-wide"
                                        />
                                        <span className="material-symbols-outlined text-outline text-[20px]">
                                            smartphone
                                        </span>
                                    </div>
                                </div>

                                <div className="p-3 rounded-xl bg-surface-container-low/80 border border-surface-container flex items-center gap-2.5 text-xs text-on-surface-variant">
                                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                                        info
                                    </span>
                                    <span>
                                        Returning players can sign in directly using only their registered name and mobile number.
                                    </span>
                                </div>

                                {/* Submit Login */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="mt-2 w-full h-14 rounded-full bg-secondary-fixed-dim hover:bg-secondary text-primary-container font-label-md text-body-lg font-bold shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-75"
                                >
                                    {loading ? (
                                        <span className="material-symbols-outlined text-[22px] animate-spin">
                                            progress_activity
                                        </span>
                                    ) : (
                                        <>
                                            <span>Login &amp; Continue</span>
                                            <span className="material-symbols-outlined text-[20px] font-bold">
                                                arrow_forward
                                            </span>
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Bottom Switch Link & Legal Caption */}
                    <div className="mt-8 pt-4 border-t border-surface-container/60 flex flex-col gap-3">
                        <p className="text-center font-body-md text-xs text-on-surface-variant">
                            {activeTab === "signup" ? (
                                <>
                                    Already have a SportSpace profile?{" "}
                                    <button
                                        type="button"
                                        onClick={() => switchTab("login")}
                                        className="text-secondary font-bold hover:underline cursor-pointer"
                                    >
                                        Login here
                                    </button>
                                </>
                            ) : (
                                <>
                                    New to SportSpace?{" "}
                                    <button
                                        type="button"
                                        onClick={() => switchTab("signup")}
                                        className="text-secondary font-bold hover:underline cursor-pointer"
                                    >
                                        Create a Beginner Account
                                    </button>
                                </>
                            )}
                        </p>
                        <p className="text-center font-caption text-caption text-on-surface-variant leading-relaxed px-4">
                            By continuing, you agree to SportSpace&apos;s{" "}
                            <a className="text-primary-container font-semibold underline underline-offset-2" href="#">
                                Terms of Service
                            </a>{" "}
                            and{" "}
                            <a className="text-primary-container font-semibold underline underline-offset-2" href="#">
                                Privacy Policy
                            </a>
                            .
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
