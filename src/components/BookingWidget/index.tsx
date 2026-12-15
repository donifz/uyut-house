"use client";

import { useState } from "react";

type Texts = {
    title: string;
    checkIn: string;
    checkOut: string;
    guests: string;
    submit: string;
    hint: string;
    message: string;
    messageNoDates: string;
};

function toLocal(date: Date) {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function pretty(value: string) {
    const [, m, d] = value.split("-");
    return `${d}.${m}`;
}

/** Dates + guests in the hero; opens WhatsApp with a ready message for the hotel. */
const BookingWidget = ({ texts, whatsappUrl }: { texts: Texts; whatsappUrl: string }) => {
    const today = toLocal(new Date());
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guests, setGuests] = useState(2);

    const message =
        checkIn && checkOut
            ? texts.message.replace("{in}", pretty(checkIn)).replace("{out}", pretty(checkOut)).replace("{guests}", String(guests))
            : texts.messageNoDates.replace("{guests}", String(guests));
    const href = `${whatsappUrl}?text=${encodeURIComponent(message)}`;

    const field =
        "w-full min-h-[48px] rounded-xl border border-white/20 bg-white/10 px-3 text-[15px] font-semibold text-white outline-none transition focus:border-[#f4c27d] focus:bg-white/15 [color-scheme:dark]";

    return (
        <form
            className="hero-in-delay mt-10 max-w-3xl rounded-[24px] border border-white/15 bg-[#0f2a24]/55 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-5"
            onSubmit={(e) => {
                e.preventDefault();
                window.open(href, "_blank", "noopener,noreferrer");
            }}
        >
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#f4c27d]">{texts.title}</p>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_1fr_0.7fr_auto]">
                <label className="block">
                    <span className="mb-1 block text-[12px] text-white/60">{texts.checkIn}</span>
                    <input
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(e) => {
                            setCheckIn(e.target.value);
                            if (checkOut && checkOut <= e.target.value) setCheckOut("");
                        }}
                        className={field}
                    />
                </label>
                <label className="block">
                    <span className="mb-1 block text-[12px] text-white/60">{texts.checkOut}</span>
                    <input
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className={field}
                    />
                </label>
                <label className="col-span-2 block md:col-span-1">
                    <span className="mb-1 block text-[12px] text-white/60">{texts.guests}</span>
                    <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={field}>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                            <option key={n} value={n} className="text-[#17352f]">
                                {n}
                            </option>
                        ))}
                    </select>
                </label>
                <div className="col-span-2 flex flex-col justify-end md:col-span-1">
                    <button
                        type="submit"
                        className="min-h-[48px] rounded-xl bg-[#f4c27d] px-6 text-[15px] font-bold text-[#17352f] transition hover:-translate-y-0.5 hover:bg-white"
                    >
                        {texts.submit}
                    </button>
                </div>
            </div>
            <p className="mt-3 text-[12px] text-white/55">{texts.hint}</p>
        </form>
    );
};

export default BookingWidget;
