'use client'

import React, { useState, useEffect } from 'react'
import { Invitation, Wish } from '@/lib/types/invitation'

// --- Components ---
import HeroSection from '../elegant/HeroSection'
import AudioPlayer from "@/app/sandbox/_component/AudioPlayer";


function ElegantTemplate({ invitation, wishes: initialWishes, guestName }: { invitation: Invitation, wishes: Wish[], guestName?: string | null }) {
    const { content } = invitation;
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [wishes, setWishes] = useState<Wish[]>(initialWishes);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleWishAdded = (newWish: Wish) => {
        setWishes([newWish, ...wishes]);
    };

    if (!mounted) return null;

    return (
        <main className="relative min-h-screen bg-neutral-950 text-white selection:bg-white/20">
            {!isOpen && (
                <div className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-black text-white">
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110"
                        style={{ backgroundImage: `url(${content.cover_photo})` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-20 text-center">
                        <div className="space-y-4">
                            <p className="text-sm font-light tracking-wide italic md:text-base">You are invited to the wedding of</p>
                            <h1 className="font-serif text-5xl leading-tight md:text-6xl">Geta & Sobirin</h1>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-2">
                                <p className="text-base text-white/80">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                                <h2 className="text-3xl font-light">{guestName || 'Tamu Undangan'}</h2>
                                <p className="mx-auto max-w-xs text-xs text-white/60">Mohon maaf apabila ada kesalahan penulisan nama dan gelar</p>
                            </div>

                            <button
                                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-0 text-sm text-black font-light backdrop-blur-sm transition hover:bg-white/75">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                     stroke-width="1.5" stroke="currentColor" className="h-2 w-2">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                          d="M21 8.25V6.75A2.25 2.25 0 0018.75 4.5H5.25A2.25 2.25 0 003 6.75v10.5A2.25 2.25 0 005.25 19.5h13.5A2.25 2.25 0 0021 17.25v-1.5M3 7.5l9 6 9-6"/>
                                </svg>
                                OPEN INVITATION
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <AudioPlayer musicUrl={content.music_url} isOpened={isOpen}/>

            <div className={isOpen ? 'block' : 'hidden'}>
                <HeroSection content={content} eventDate={invitation.eventDate}/>

                <div className="relative z-10">
                    {/* Footer simple */}
                    <footer className="py-12 text-center bg-stone-100 text-stone-400">
                        <p className="text-[10px] tracking-[0.3em] uppercase">
                            Made with ♥ by KeNikahan
                        </p>
                    </footer>
                </div>
            </div>
        </main>
    )
}

// --- Dummy Data ---

const dummyInvitation: Invitation = {
    id: "inv-12345",
    slug: "aisyah-ahmad",
    status: "active",
    eventDate: "2026-12-25T08:00:00Z",
    viewCount: 150,
    createdAt: "2026-01-01T00:00:00Z",
    expiresAt: "2027-01-01T00:00:00Z",
    template: { name: "Elegant Classic", category: "nikah" },
    _count: { rsvps: 20, wishes: 15 },
    content: {
        bride_name: "Aisyah Putri, S.E.",
        bride_nickname: "Aisyah",
        bride_father_name: "Bpk. Abdullah",
        bride_mother_name: "Ibu Fatimah",
        bride_photo: "https://od.lk/s/ODlfNDkwMjc4MTVf/ChatGPT%20Image%20May%2030%2C%202026%2C%2010_25_25%20PM.png",
        groom_name: "Ahmad Rizky, S.Kom.",
        groom_nickname: "Ahmad",
        groom_father_name: "Bpk. Budi",
        groom_mother_name: "Ibu Siti",
        groom_photo: "https://od.lk/s/ODlfNDkwMjc4MTlf/ChatGPT%20Image%20May%2030%2C%202026%2C%2010_27_49%20PM.png",
        cover_photo: "https://od.lk/s/ODlfNDkwMjc4MTdf/ChatGPT%20Image%20May%2030%2C%202026%2C%2010_24_57%20PM.png",
        music_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        akad_time: "08:00 - 10:00 WIB",
        reception_time: "11:00 - Selesai",
        venue_name: "Gedung Serbaguna Senayan",
        venue_address: "Jl. Pintu Satu Senayan, Gelora, Kecamatan Tanah Abang, Kota Jakarta Pusat",
        maps_url: "https://goo.gl/maps/example",
        quote: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
        quote_source: "QS. Ar-Rum: 21",
        gallery: [
            "https://od.lk/s/ODlfNDkwMjc4MjJf/ChatGPT%20Image%20May%2030%2C%202026%2C%2010_31_25%20PM.png",
            "https://od.lk/s/ODlfNDkwMjc4MjFf/ChatGPT%20Image%20May%2030%2C%202026%2C%2010_33_03%20PM.png",
            "https://od.lk/s/ODlfNDkwMjc4MjNf/ChatGPT%20Image%20May%2030%2C%202026%2C%2010_36_51%20PM.png",
            "https://od.lk/s/ODlfNDkwMjc4MTdf/ChatGPT%20Image%20May%2030%2C%202026%2C%2010_24_57%20PM.png"
        ],
        bank_name: "BCA",
        bank_account_name: "Ahmad Rizky",
        bank_account_number: "1234567890"
    }
}

const dummyWishes: Wish[] = [
    {
        id: "wish-1",
        invitationId: "inv-12345",
        name: "Budi & Keluarga",
        message: "Selamat menempuh hidup baru! Semoga samawa.",
        createdAt: "2026-05-30T10:00:00Z"
    },
    {
        id: "wish-2",
        invitationId: "inv-12345",
        name: "Siska",
        message: "Lancar sampai hari H ya Ais! Doa terbaik buat kalian.",
        createdAt: "2026-05-30T11:30:00Z"
    }
]

// --- Page Component ---

export default function SandboxPage() {
    return (
        <ElegantTemplate
            invitation={dummyInvitation}
            wishes={dummyWishes}
            guestName="Bapak/Ibu Tamu Undangan"
        />
    )
}
