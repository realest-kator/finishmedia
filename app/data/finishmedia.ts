/**
 * Finish Media — Static Fallback Data
 *
 * Used when Supabase is not configured or as default seed content.
 * Mirrors the content model from the WordPress PHP shortcodes.
 */

import type {
  Talent,
  EventItem,
  Promotion,
  GalleryItem,
  BlogPost,
  Service,
  FaqItem,
  Brand,
} from "@/lib/types";

export const SERVICES: Service[] = [
  {
    id: "talent-management",
    title: "Talent Management",
    description:
      "Full-service representation for musicians, dancers, actors, models, and creative artists, from discovery to career-long development.",
    icon: "users",
  },
  {
    id: "promotions",
    title: "Promotions",
    description:
      "Strategic promotional campaigns that put your brand in front of the right audience at the right time.",
    icon: "trending-up",
  },
  {
    id: "events",
    title: "Events",
    description:
      "End-to-end event production and talent booking for concerts, launches, brand activations, and private functions.",
    icon: "calendar",
  },
  {
    id: "ambassadorial",
    title: "Ambassadorial Partnerships",
    description:
      "Connecting brands with the right talent for long-term ambassadorial and endorsement partnerships.",
    icon: "handshake",
  },
  {
    id: "logistics",
    title: "Logistics",
    description:
      "Finish Logistics handles movement — equipment, freight, tour coordination and supply-chain support for the entertainment and events industry.",
    icon: "truck",
    isLogistics: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I book a talent through Finish Media?",
    answer:
      "Visit our Contact page and fill out the booking form with your event details, preferred talent, and budget range. Our team will respond within 48 hours to discuss availability and next steps.",
  },
  {
    question: "Can I apply to join the Finish Media roster?",
    answer:
      "Yes. We are always looking for exceptional talent. Click the Join Us button in the header or visit our Contact page to submit your portfolio, social links, and a brief introduction.",
  },
  {
    question: "What types of events do you produce?",
    answer:
      "We produce concerts, album launches, brand activations, corporate functions, fashion shows, and private events. Our team handles talent booking, production, logistics, and promotion.",
  },
  {
    question: "Do you work with brands on ambassadorial partnerships?",
    answer:
      "Absolutely. We connect brands with the right talent for long-term endorsement and ambassadorial deals. Visit our Partner page to start a conversation.",
  },
  {
    question: "What is Finish Logistics?",
    answer:
      "Finish Logistics is our dedicated logistics arm supporting the entertainment and events industry with freight, haulage, equipment transport, and supply-chain management.",
  },
  {
    question: "Which regions do you operate in?",
    answer:
      "We are based in Nigeria and serve clients across Africa and internationally. Our talent and event services are available worldwide.",
  },
];

export const BRANDS: Brand[] = [];

export const INITIAL_TALENTS: Talent[] = [
  {
    "id": "t1",
    "slug": "asive-mtsolo",
    "name": "Asive Mtsolo",
    "sector": "Music",
    "profile_subtitle": "Asive Mtsolo is a South African singer, songwriter, and performer known for warm vocals, honest storytelling, and pop music that feels like sunshine in winter.\n\nRooted in South Africa, Asive brings a sound that blends catchy melodies, soul, and African rhythm. As both a writer and performer, she’s passionate about creating music that connects , songs about love, growth, and the moments that make us feel alive.\n\nAsive has worked with and written alongside some of the country’s most respected names including Pcee, Busta 929, ShaunMusiq, Eeqe The Dreamer, S.N.E, Ngobese, Visca, TBO, Dankie Boi, and Blacksjnr. These collaborations have shaped her sound and helped her build a reputation as a versatile voice in the studio and on stage.\n\nOn stage, Asive brings energy, presence, and joy. In the studio, she brings truth. Her goal is simple: to make music that lifts people up and reminds them there’s still light, even in the coldest seasons. New music on the way.",
    "spotify_url": "https://open.spotify.com/artist/1ukzoyzAE7KBqavCyifmED?si=XU4NxRdDRvq__fKt47eVKQ",
    "instagram_url": "https://www.instagram.com/asivemtsolo/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/IMG_0335.jpg",
    "categories": [
      "developing"
    ],
    "status": "published",
    "sort_order": 1
  },
  {
    "id": "t2",
    "slug": "nation-365",
    "name": "Nation-365",
    "sector": "Music",
    "profile_subtitle": "Nation-365 is a South African singer, songwriter, and performer with a voice built for truth.\n\nNation-365’s journey in music started with stories, the ones told at home, in the streets, and in the studio late at night. He takes those stories and turns them into songs that are rooted, rhythmic, and real. His sound sits at the crossroads of pop, soul, and African rhythm, made for both radio and the dancefloor.\n\nAs a songwriter, Inga writes with purpose. As a performer, he shows up fully, bringing energy, soul, and connection to every crowd.\n\nHe’s shared studios and stages with some of the biggest names in the scene including *DBN Gogo, Zuma Amaroto, Tyler ICU, Busta 929, and Chinno Kid*. Working with them sharpened his craft and gave him a sound that’s versatile, current, and unmistakably his own.\n\nInga believes music should mean something. It should hold you, move you, and remind you where you come from.",
    "spotify_url": "https://open.spotify.com/artist/7EtyNQtFW6fsD34PVJzXj0?si=MKnb-UaUQzqjaYDsJ7xUJQ",
    "instagram_url": "https://www.instagram.com/nation_365/",
    "youtube_url": "https://music.youtube.com/channel/UC3osSrdEj2lXEiTP7DANbiQ",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/IMG_0235.jpg",
    "categories": [
      "developing"
    ],
    "status": "published",
    "sort_order": 2
  },
  {
    "id": "t3",
    "slug": "goya-menor",
    "name": "Goya Menor",
    "sector": "Music, Hypeman",
    "card_tagline": "Member: Recording Academy(Grammy) Class of 2023",
    "profile_subtitle": "Born as Bright Goya, he is a multi-talented Nigerian singer, rapper, hype man, and record producer. Born and raised in Edo State, Nigeria, he holds a bachelor's degree in sociology from Ambrose Alli University (AAU) in Ekpoma and was later conferred with an honorary doctorate degree in Business Management. He is widely recognized for bridging the gap between club hype artistry and mainstream global music charts.",
    "spotify_url": "https://open.spotify.com/artist/4TWOviIGJMWH79dyovGkaX?si=ov6TXwXRRUm9ULrBQkvIlw",
    "instagram_url": "https://www.instagram.com/goya_menor?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    "twitter_url": "https://x.com/goyamenor",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/goya-menor.jpg",
    "categories": [
      "established"
    ],
    "status": "published",
    "sort_order": 3
  },
  {
    "id": "t4",
    "slug": "magnito",
    "name": "Magnito",
    "sector": "Music",
    "card_tagline": "Magnito Freshout",
    "profile_subtitle": "Born Muhammed Usman Adamu, Magnito is a prominent Nigerian rapper, singer, and songwriter noted for his highly unique storytelling and conversational rap style. Hailing from the Idoma tribe of Benue State and raised in Abuja, he holds a degree in Business Management from the University of Jos.",
    "spotify_url": "https://open.spotify.com/artist/1u3Hw4LXhW2EeCR3Wanqan?si=0sYkCvJMTruJ71F82TkE1w",
    "instagram_url": "https://www.instagram.com/magnitofreshout/",
    "twitter_url": "https://x.com/magnitofreshout/",
    "youtube_url": "https://www.youtube.com/channel/UCFlqXCNwlVaVHMzSdP11lnA",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/magnito.jpg",
    "categories": [
      "established"
    ],
    "status": "published",
    "sort_order": 4
  },
  {
    "id": "t5",
    "slug": "fidelis-chibueze",
    "name": "Fidelis Chibueze",
    "sector": "Management",
    "card_tagline": "Fidelitysure",
    "instagram_url": "https://www.instagram.com/fidelitysure/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/SAGA9467-3-scaled.jpg",
    "categories": [
      "established"
    ],
    "status": "published",
    "sort_order": 5
  },
  {
    "id": "t6",
    "slug": "qnzy",
    "name": "Qnzy",
    "sector": "Music",
    "card_tagline": "Ejebleje",
    "profile_subtitle": "Qnzy is a singer-songwriter and producer based in Houston, Texas. While he was born in Port Harcourt, Nigeria, and raised in South East London, he operates as a Houston-based artist and frequently performs at local venues across the city.",
    "spotify_url": "https://open.spotify.com/artist/0joTIaZCxIdDAmrYlzPspz?si=PMN-oTyxT2m_eewoytgV2Q",
    "instagram_url": "https://www.instagram.com/princeqnzy/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/qnzy.jpg",
    "categories": [
      "developing"
    ],
    "status": "published",
    "sort_order": 6
  },
  {
    "id": "t7",
    "slug": "icebeatchillz",
    "name": "Icebeatchillz",
    "sector": "DJ",
    "card_tagline": "DJ Icebeatchillz",
    "profile_subtitle": "DJ Icebeatchillz",
    "instagram_url": "https://www.instagram.com/icebeatchillz/",
    "twitter_url": "https://www.x.com/icebeatchillz/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/dj-icebeatzchillz.jpg",
    "categories": [
      "developing"
    ],
    "status": "published",
    "sort_order": 7
  },
  {
    "id": "t8",
    "slug": "big-smart",
    "name": "Big Smart",
    "sector": "MC, Hypeman, Event Host",
    "card_tagline": "Africa's Leading Hypeman",
    "profile_subtitle": "Africa's Leading Hypeman",
    "audio_embed_url": "<iframe data-testid=\"embed-iframe\" style=\"border-radius:12px\" src=\"https://open.spotify.com/embed/artist/6g8gm81rvUz82cGB3Ry1tn?utm_source=generator&si=634c51f8635541af\" width=\"100%\" height=\"352\" frameBorder=\"0\" allowfullscreen=\"\" allow=\"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture\" loading=\"lazy\"></iframe>",
    "instagram_url": "https://www.instagram.com/bigsmart_/",
    "twitter_url": "https://www.x.com/bigsmart_/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/big-smart.jpg",
    "categories": [
      "established"
    ],
    "status": "published",
    "sort_order": 8
  },
  {
    "id": "t9",
    "slug": "kwate",
    "name": "Kwate",
    "sector": "Music",
    "card_tagline": "Dynamic Artiste of the Year 2025",
    "profile_subtitle": "Dynamic Artiste of the Year (2025)",
    "spotify_url": "https://open.spotify.com/album/59RQQ4Qo5M31lWvc5W5wQh?si=vQqcebnNSn-UCs-OqLxU7w",
    "audio_embed_url": "<iframe data-testid=\"embed-iframe\" style=\"border-radius:12px\" src=\"https://open.spotify.com/embed/album/59RQQ4Qo5M31lWvc5W5wQh?utm_source=generator&si=44032ef2dfc847d0\" width=\"50%\" height=\"352\" frameBorder=\"0\" allowfullscreen=\"\" allow=\"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture\" loading=\"lazy\"></iframe> ",
    "instagram_url": "https://www.instagram.com/kwate4u/",
    "twitter_url": "https://www.x.com/kwate4u/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/06/kwate.jpg",
    "categories": [
      "established"
    ],
    "status": "published",
    "sort_order": 9
  },
  {
    "id": "t10",
    "slug": "benzy-cruz",
    "name": "Benzy Cruz",
    "sector": "Music Artiste",
    "profile_subtitle": "Location: Dallas\n\nBenzy Cruz is a Nigerian singer, songwriter, and composer based out of Benin City. Known for his breakout 2023 EP LET THEM KNOW and hits like PARTY SHOES, he continues to push iconic sounds to his fanbase",
    "spotify_url": "https://music.apple.com/ng/song/osadebe/1873894458",
    "audio_embed_url": "<iframe allow=\"autoplay *; encrypted-media *; fullscreen *; clipboard-write\" frameborder=\"0\" height=\"175\" style=\"width:100%;max-width:660px;overflow:hidden;border-radius:10px;\" sandbox=\"allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation\" src=\"https://embed.music.apple.com/ng/song/osadebe/1873894458\"></iframe>",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/benzy-cruz.jpg",
    "categories": [
      "developing"
    ],
    "status": "published",
    "sort_order": 10
  },
  {
    "id": "t11",
    "slug": "h2h",
    "name": "H2H",
    "sector": "Music Artiste",
    "card_tagline": "RealH2H",
    "profile_subtitle": "Location: Columbus\n\nJideofor Henry Okolo, better known as H2h is a US-based Nigerian artist taking Afro-fusion to the global stage. Born in Nigeria, H2h seamlessly blends authentic African rhythms with sleek, modern production.",
    "spotify_url": "https://open.spotify.com/track/60xuHxMzohkbVcFMQ2DH9j?si=6d3f5f5498e141f0",
    "audio_embed_url": "<iframe data-testid=\"embed-iframe\" style=\"border-radius:12px\" src=\"https://open.spotify.com/embed/track/60xuHxMzohkbVcFMQ2DH9j?utm_source=generator&si=12a71893eb61433e\" width=\"50%\" height=\"152\" frameBorder=\"0\" allowfullscreen=\"\" allow=\"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture\" loading=\"lazy\"></iframe>",
    "instagram_url": "https://www.instagram.com/realh2h/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/06/finishartist.jpg",
    "categories": [
      "developing"
    ],
    "status": "published",
    "sort_order": 11
  },
  {
    "id": "t12",
    "slug": "caliph",
    "name": "Caliph",
    "sector": "Music Artiste",
    "card_tagline": "The Blueprint",
    "profile_subtitle": "Location: Houston, Texas\n\nKnown for blending R&B, local Yoruba, ,upscale and Afrobeats sounds",
    "spotify_url": "https://open.spotify.com/artist/6vJfZRJYmQUR8YCRMd0ka2?si=THVJ5cXtTtOKCvMAbTdS_A",
    "instagram_url": "https://www.instagram.com/_caliph._/",
    "booking_cta_type": "default",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/06/Caliph.jpg",
    "categories": [
      "developing"
    ],
    "status": "published",
    "sort_order": 12
  }
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    "id": "e1",
    "slug": "fame-and-fortune-release-party",
    "title": "Fame And Fortune Ft Snoop Dogg Song Release Party",
    "event_date": "2026-07-10T22:00:00.000Z",
    "venue_name": "Miami Garden",
    "location_city": "7102 Woodland DR, Indianapolis, IN 46278",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/EVENT-IMG_6965.jpg",
    "ticket_status": "available",
    "event_price": "FREE",
    "dress_code": "Dress To Impress",
    "performing_talent": [
      "kwate",
      "big-smart"
    ],
    "status": "past",
    "sort_order": 1
  },
  {
    "id": "e2",
    "slug": "4th-of-july-finale",
    "title": "4TH OF JULY FINALE",
    "event_date": "2026-07-05T22:00:00.000Z",
    "venue_name": "Sky Lounge 2.0 - HOOKAH BAR GRILL",
    "location_city": "2693 HIGHWAY 6, SOUTH HOUSTON TX 770821",
    "description": "Featuring:\n\nDJ SAUCE\n\nDJ MODELO\n\nDJ PRINCE\n\nBIG SMART\n\nBOSSMC MIKOLO",
    "body_html": "<h3>Featuring:</h3>\n<ul>\n<li>DJ SAUCE</li>\n<li>DJ MODELO</li>\n<li>DJ PRINCE</li>\n<li>BIG SMART</li>\n<li>BOSSMC MIKOLO</li>\n</ul>\n<p><img src=\"https://finishmedia.biggistdaily.com/wp-content/uploads/2026/07/Event-IMG-20260703-WA0009.jpg\" alt=\"4TH OF JULY FINALE\"></p>",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/Event-IMG-20260703-WA0009.jpg",
    "ticket_status": "available",
    "dress_code": "Dress To Impress",
    "performing_talent": [
      "big-smart"
    ],
    "status": "past",
    "sort_order": 2
  },
  {
    "id": "e3",
    "slug": "obis-house-new-jersey",
    "title": "OBI'S HOUSE NEW JERSEY",
    "event_date": "2026-07-11T22:00:00.000Z",
    "venue_name": "XL Night Club",
    "location_city": "New Jersey, USA",
    "description": "Host: Big Smart",
    "body_html": "<p>Host: <a href=\"https://finishmedia.biggistdaily.com/talent/big-smart/\">Big Smart</a></p>\n<p><img src=\"https://finishmedia.biggistdaily.com/wp-content/uploads/2026/07/IMG-20260708-WA0001.jpg\" alt=\"\"></p>",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/IMG-20260708-WA0001.jpg",
    "ticket_status": "available",
    "event_price": "SCAN QR CODE IN FLYER",
    "dress_code": "DRESS TO IMPRESS",
    "performing_talent": [],
    "status": "past",
    "sort_order": 3
  },
  {
    "id": "e4",
    "slug": "afrobeat-fest-2026",
    "title": "AFROBEAT FEST 2026",
    "event_date": "2026-07-11T12:00:00.000Z",
    "venue_name": "Millitary Park, AFROBEATFESTNEWARK",
    "location_city": "Newark, New Jersey",
    "description": "HOST: Big Smart",
    "body_html": "<p><strong>HOST: <a href=\"https://finishmedia.biggistdaily.com/talent/big-smart/\">Big Smart</a></strong></p>\n<p><img src=\"https://finishmedia.biggistdaily.com/wp-content/uploads/2026/07/IMG-20260708-WA0000.jpg\" alt=\"Afrobeats Fest\"></p>",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/IMG-20260708-WA0000.jpg",
    "ticket_status": "available",
    "dress_code": "DRESS TO IMPRESS",
    "performing_talent": [],
    "status": "past",
    "sort_order": 4
  },
  {
    "id": "e5",
    "slug": "loud-in-africa",
    "title": "Loud In Africa",
    "event_date": "2026-08-14T22:00:00.000Z",
    "venue_name": "Racket NYC",
    "location_city": "431 W 16th St, New York",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/86851c90441f42528e9450ade8dea21c.jpg",
    "ticket_status": "available",
    "dress_code": "DRESS TO IMPRESS",
    "performing_talent": [],
    "status": "past",
    "sort_order": 5
  },
  {
    "id": "e6",
    "slug": "afromxdness-with-timaya",
    "title": "AFROMXDNESS WITH TIMAYA",
    "event_date": "2026-07-18T22:00:00.000Z",
    "venue_name": "Wakkys Restaurant and Lounge",
    "location_city": "New York, USA",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/IMG-20260714-WA0021.jpg",
    "ticket_status": "available",
    "event_price": "$40",
    "dress_code": "DRESS TO IMPRESS",
    "performing_talent": [
      "big-smart",
      "kwate"
    ],
    "status": "past",
    "sort_order": 6
  },
  {
    "id": "e7",
    "slug": "big-will-birthday-party-with-dj-tunez",
    "title": "BIG WILL BIRTHDAY PARTY WITH DJ TUNEZ",
    "event_date": "2026-07-25T20:00:00.000Z",
    "venue_name": "100 S CENTRAL EXPY SITE 49 RICHARDSON TX 75080",
    "location_city": "Texas, United States",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/IMG-20260714-WA0024.jpg",
    "ticket_url": "https://fusionvibes.com",
    "ticket_status": "available",
    "event_price": "Check Fusionvibes.com",
    "dress_code": "DRESS TO IMPRESS",
    "performing_talent": [],
    "status": "past",
    "sort_order": 7
  },
  {
    "id": "e8",
    "slug": "afro-culture-fest",
    "title": "AFRO CULTURE FEST",
    "event_date": "2026-08-15T12:00:00.000Z",
    "venue_name": "Douglas Park",
    "location_city": "Chicago, United States",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/IMG-20260714-WA0022.jpg",
    "ticket_status": "available",
    "performing_talent": [
      "big-smart"
    ],
    "status": "past",
    "sort_order": 8
  },
  {
    "id": "e9",
    "slug": "afrobeats-sunday-with-friends",
    "title": "Afrobeats Sunday With Friends",
    "event_date": "2026-07-26T17:32:00.000Z",
    "venue_name": "11573 WILCREST DR, HOUSTON, TX 77099",
    "location_city": "TEXAS, USA",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/91ec18e55da14bbfa38cc7bcf78bb865.jpg",
    "ticket_status": "available",
    "dress_code": "DRESS TO IMPRESS",
    "performing_talent": [
      "big-smart"
    ],
    "status": "past",
    "sort_order": 9
  },
  {
    "id": "e10",
    "slug": "diaspora-fest-3-0",
    "title": "DIASPORA FEST 3.0",
    "event_date": "2026-12-30T09:35:00.000Z",
    "venue_name": "VODA BEACH",
    "location_city": "ELEGUSHI LAGOS NIGERIA",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-09-at-9.37.03-AM.jpeg",
    "ticket_status": "available",
    "dress_code": "Dress To Impress",
    "performing_talent": [
      "big-smart"
    ],
    "status": "upcoming",
    "sort_order": 10
  },
  {
    "id": "e11",
    "slug": "big-fest",
    "title": "Big Fest",
    "event_date": "2026-12-19T00:00:00.000Z",
    "venue_name": "Loud House",
    "location_city": "131B, Ahmadu Bello Way, Victoria Island, CVD, Lagos Nigeria",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-09-at-9.49.34-AMssa-scaled.jpeg",
    "ticket_status": "available",
    "dress_code": "Dress To Impress",
    "performing_talent": [
      "big-smart"
    ],
    "status": "upcoming",
    "sort_order": 11
  }
];

export const INITIAL_PROMOTIONS: Promotion[] = [
  {
    "id": "p1",
    "slug": "big-smart-alabukun-ft-mac-d",
    "title": "Big Smart – Alabukun ft Mac D",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/alabukun.jpg",
    "promotion_type": "single",
    "button_text": "Listen Now",
    "external_url": "https://open.spotify.com/track/4vt5kKW4BA7DcHpvLvMuKG?si=ace2f0d1fe1c401d",
    "spotify_url": "https://open.spotify.com/track/4vt5kKW4BA7DcHpvLvMuKG?si=ace2f0d1fe1c401d",
    "audio_embed_url": "<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/2n_JeKsFwZg?si=VFM_0gyk1K0FXZmv\" title=\"YouTube video player\" frameborder=\"0\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share\" referrerpolicy=\"strict-origin-when-cross-origin\" allowfullscreen></iframe>",
    "status": "active",
    "sort_order": 1
  },
  {
    "id": "p2",
    "slug": "banwo-vibes-ft-big-smart",
    "title": "Banwo – Vibes Ft Big Smart",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/07/banwo.jpg",
    "promotion_type": "single",
    "button_text": "Listen Now",
    "external_url": "https://open.spotify.com/track/66YUhL0zmHARQyGOVdS3kt?si=0600545adfa24324",
    "spotify_url": "https://open.spotify.com/track/66YUhL0zmHARQyGOVdS3kt?si=0600545adfa24324",
    "status": "active",
    "sort_order": 2
  },
  {
    "id": "p3",
    "slug": "big-smart-nirvana-album",
    "title": "Big Smart – Nirvana Album",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/12/Nirvana.jpg",
    "promotion_type": "album_release",
    "button_text": "Listen Now",
    "external_url": "https://open.spotify.com/track/545BZhS4O03difKJwnuRKv?si=95f0eb66ec3848ac",
    "spotify_url": "https://open.spotify.com/track/545BZhS4O03difKJwnuRKv?si=95f0eb66ec3848ac",
    "audio_embed_url": "<iframe data-testid=\"embed-iframe\" style=\"border-radius:12px\" src=\"https://open.spotify.com/embed/album/0X21878c6vllWwvvTEZ33I?utm_source=generator&si=80846d9e07344b6f\" width=\"100%\" height=\"352\" frameBorder=\"0\" allowfullscreen=\"\" allow=\"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture\" loading=\"lazy\"></iframe>",
    "status": "active",
    "sort_order": 3
  },
  {
    "id": "p4",
    "slug": "big-smart-nirvana",
    "title": "Big Smart – Nirvana",
    "cover_image": "https://finishmedia.org/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-09-at-9.49.34-AMbc.jpeg",
    "promotion_type": "single",
    "button_text": "Listen Now",
    "external_url": "https://open.spotify.com/track/545BZhS4O03difKJwnuRKv?si=95f0eb66ec3848ac&nd=1&dlsi=542395015f1d492c",
    "spotify_url": "https://open.spotify.com/track/545BZhS4O03difKJwnuRKv?si=95f0eb66ec3848ac&nd=1&dlsi=542395015f1d492c",
    "audio_embed_url": "<iframe data-testid=\"embed-iframe\" style=\"border-radius:12px\" src=\"https://open.spotify.com/embed/album/0X21878c6vllWwvvTEZ33I?utm_source=generator&si=8bdc3fe163194acd\" width=\"100%\" height=\"352\" frameBorder=\"0\" allowfullscreen=\"\" allow=\"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture\" loading=\"lazy\"></iframe>",
    "status": "active",
    "sort_order": 4
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    "id": "g1",
    "title": "Kwate",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/06/kwatefreestly.jpg",
    "video_url": "https://www.instagram.com/reel/DUtKlrlDFNb/?igsh=eHZ0Y2lvYmkzam1k",
    "video_embed": "<blockquote class=\"instagram-media\" data-instgrm-permalink=\"https://www.instagram.com/reel/DUtKlrlDFNb/?igsh=eHZ0Y2lvYmkzam1k\" data-instgrm-version=\"12\" style=\" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:99.375%; width:undefinedpx;height:undefinedpx;max-height:100%; width:undefinedpx;\"><div style=\"padding:16px;\"> <a id=\"main_link\" href=\"reel/DUtKlrlDFNb/?igsh=eHZ0Y2lvYmkzam1k\" style=\" background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;\" target=\"_blank\"> <div style=\" display: flex; flex-direction: row; align-items: center;\"> <div style=\"background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 40px; margin-right: 14px; width: 40px;\"></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 100px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 60px;\"></div></div></div><div style=\"padding: 19% 0;\"></div> <div style=\"display:block; height:50px; margin:0 auto 12px; width:50px;\"><svg width=\"50px\" height=\"50px\" viewBox=\"0 0 60 60\" version=\"1.1\" xmlns=\"https://www.w3.org/2000/svg\" xmlns:xlink=\"https://www.w3.org/1999/xlink\"><g stroke=\"none\" stroke-width=\"1\" fill=\"none\" fill-rule=\"evenodd\"><g transform=\"translate(-511.000000, -20.000000)\" fill=\"#000000\"><g><path d=\"M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.755,65.022 516.623,62.101 C516.479,58.943 516.448,57.996 516.448,50 C516.448,42.003 516.479,41.056 516.623,37.899 C516.755,34.978 517.244,33.391 517.654,32.338 C518.197,30.938 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.938 564.346,32.338 C564.756,33.391 565.244,34.978 565.378,37.899 C565.522,41.056 565.552,42.003 565.552,50 C565.552,57.996 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.834 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.834 521.349,21.575 C519.376,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.326,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.326,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.376,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631\"></path></g></g></g></svg></div><div style=\"padding-top: 8px;\"> <div style=\" color:#3897f0; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:550; line-height:18px;\"> View this post on Instagram</div></div><div style=\"padding: 12.5% 0;\"></div> <div style=\"display: flex; flex-direction: row; margin-bottom: 14px; align-items: center;\"><div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(0px) translateY(7px);\"></div> <div style=\"background-color: #F4F4F4; height: 12.5px; transform: rotate(-45deg) translateX(3px) translateY(1px); width: 12.5px; flex-grow: 0; margin-right: 14px; margin-left: 2px;\"></div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(9px) translateY(-18px);\"></div></div><div style=\"margin-left: 8px;\"> <div style=\" background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 20px; width: 20px;\"></div> <div style=\" width: 0; height: 0; border-top: 2px solid transparent; border-left: 6px solid #f4f4f4; border-bottom: 2px solid transparent; transform: translateX(16px) translateY(-4px) rotate(30deg)\"></div></div><div style=\"margin-left: auto;\"> <div style=\" width: 0px; border-top: 8px solid #F4F4F4; border-right: 8px solid transparent; transform: translateY(16px);\"></div> <div style=\" background-color: #F4F4F4; flex-grow: 0; height: 12px; width: 16px; transform: translateY(-4px);\"></div> <div style=\" width: 0; height: 0; border-top: 8px solid #F4F4F4; border-left: 8px solid transparent; transform: translateY(-4px) translateX(8px);\"></div></div></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center; margin-bottom: 24px;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 224px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 144px;\"></div></div></a><p style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; line-height:17px; margin-bottom:0; margin-top:8px; overflow:hidden; padding:8px 0 7px; text-align:center; text-overflow:ellipsis; white-space:nowrap;\"><a href=\"https://www.instagram.com/reel/DUtKlrlDFNb/?igsh=eHZ0Y2lvYmkzam1k/\" style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:normal; line-height:17px; text-decoration:none;\" target=\"_blank\">Shared post</a> on <time style=\" font-family:Arial,sans-serif; font-size:14px; line-height:17px;\">Time</time></p></div></blockquote><script async src=\"https://www.instagram.com/embed.js\"></script><div style=\"overflow: auto; position: absolute; height: 0pt; width: 0pt;\"><a href=\"https://www.televizia.live/\">Televizia</a></div></div><style>.boxes3{height:175px;width:153px;} #n img{max-height:none!important;max-width:none!important;background:none!important} #inst i{max-height:none!important;max-width:none!important;background:none!important}</style></div>",
    "category": "video",
    "sort_order": 1,
    "active": true
  },
  {
    "id": "g2",
    "title": "Kwate4U",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/06/kwate2-scaled.jpg",
    "category": "photo",
    "sort_order": 2,
    "active": true
  },
  {
    "id": "g3",
    "title": "Kwate4U 🔥🔥",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/06/kwate.jpg",
    "category": "photo",
    "sort_order": 3,
    "active": true
  },
  {
    "id": "g4",
    "title": "Superstar Caliph",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/06/caliph-finishmedia.jpg",
    "category": "photo",
    "sort_order": 4,
    "active": true
  },
  {
    "id": "g5",
    "title": "The Real H2H",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/06/finishmediaartists.jpg",
    "category": "photo",
    "sort_order": 5,
    "active": true
  },
  {
    "id": "g6",
    "title": "284",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/06/benzycruz.jpg",
    "category": "photo",
    "sort_order": 6,
    "active": true
  },
  {
    "id": "g7",
    "title": "Qnzy @nRiver Benue",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/07/qnzy-trip-to-rver-benue.jpg",
    "category": "photo",
    "sort_order": 7,
    "active": true
  },
  {
    "id": "g8",
    "title": "Davido & Big Smart",
    "image_url": "https://finishmedia.org/wp-content/uploads/2026/12/davido-big-smart.jpg",
    "video_embed": "<blockquote class=\"instagram-media\" data-instgrm-captioned data-instgrm-permalink=\"https://www.instagram.com/reel/DfW4FwzOGpO/?utm_source=ig_embed&amp;utm_campaign=loading\" data-instgrm-version=\"14\" style=\" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);\"><div style=\"padding:16px;\"> <a href=\"https://www.instagram.com/reel/DfW4FwzOGpO/?utm_source=ig_embed&amp;utm_campaign=loading\" style=\" background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;\" target=\"_blank\"> <div style=\" display: flex; flex-direction: row; align-items: center;\"> <div style=\"background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 40px; margin-right: 14px; width: 40px;\"></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 100px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 60px;\"></div></div></div><div style=\"padding: 19% 0;\"></div> <div style=\"display:block; height:50px; margin:0 auto 12px; width:50px;\"><svg width=\"50px\" height=\"50px\" viewBox=\"0 0 60 60\" version=\"1.1\" xmlns=\"https://www.w3.org/2000/svg\" xmlns:xlink=\"https://www.w3.org/1999/xlink\"><g stroke=\"none\" stroke-width=\"1\" fill=\"none\" fill-rule=\"evenodd\"><g transform=\"translate(-511.000000, -20.000000)\" fill=\"#000000\"><g><path d=\"M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.755,65.022 516.623,62.101 C516.479,58.943 516.448,57.996 516.448,50 C516.448,42.003 516.479,41.056 516.623,37.899 C516.755,34.978 517.244,33.391 517.654,32.338 C518.197,30.938 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.938 564.346,32.338 C564.756,33.391 565.244,34.978 565.378,37.899 C565.522,41.056 565.552,42.003 565.552,50 C565.552,57.996 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.834 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.834 521.349,21.575 C519.376,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.326,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.326,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.376,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631\"></path></g></g></g></svg></div><div style=\"padding-top: 8px;\"> <div style=\" color:#3897f0; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:550; line-height:18px;\">View this post on Instagram</div></div><div style=\"padding: 12.5% 0;\"></div> <div style=\"display: flex; flex-direction: row; margin-bottom: 14px; align-items: center;\"><div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(0px) translateY(7px);\"></div> <div style=\"background-color: #F4F4F4; height: 12.5px; transform: rotate(-45deg) translateX(3px) translateY(1px); width: 12.5px; flex-grow: 0; margin-right: 14px; margin-left: 2px;\"></div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(9px) translateY(-18px);\"></div></div><div style=\"margin-left: 8px;\"> <div style=\" background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 20px; width: 20px;\"></div> <div style=\" width: 0; height: 0; border-top: 2px solid transparent; border-left: 6px solid #f4f4f4; border-bottom: 2px solid transparent; transform: translateX(16px) translateY(-4px) rotate(30deg)\"></div></div><div style=\"margin-left: auto;\"> <div style=\" width: 0px; border-top: 8px solid #F4F4F4; border-right: 8px solid transparent; transform: translateY(16px);\"></div> <div style=\" background-color: #F4F4F4; flex-grow: 0; height: 12px; width: 16px; transform: translateY(-4px);\"></div> <div style=\" width: 0; height: 0; border-top: 8px solid #F4F4F4; border-left: 8px solid transparent; transform: translateY(-4px) translateX(8px);\"></div></div></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center; margin-bottom: 24px;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 224px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 144px;\"></div></div></a><p style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; line-height:17px; margin-bottom:0; margin-top:8px; overflow:hidden; padding:8px 0 7px; text-align:center; text-overflow:ellipsis; white-space:nowrap;\"><a href=\"https://www.instagram.com/reel/DfW4FwzOGpO/?utm_source=ig_embed&amp;utm_campaign=loading\" style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:normal; line-height:17px; text-decoration:none;\" target=\"_blank\">A post shared by Joseph oche udeh (@bigsmart__)</a></p></div></blockquote>\r\n<script async src=\"//www.instagram.com/embed.js\"></script>",
    "category": "video",
    "sort_order": 8,
    "active": true
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    slug: "the-rise-of-afro-soul",
    title: "The Rise of Afro-Soul: Why the World is Listening",
    excerpt:
      "From Lagos to London, Afro-soul is reshaping global music. We explore the movement and the talent driving it.",
    cover_image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&h=600&fit=crop",
    content: [
      { type: "paragraph", text: "Afro-soul is no longer a niche. It is a global movement." },
      { type: "paragraph", text: "At Finish Media, we have watched artists like Bella Okoro bridge traditional Afrobeat with soulful storytelling, creating a sound that resonates far beyond Africa." },
      { type: "heading", text: "Why now?" },
      { type: "paragraph", text: "Streaming platforms, social media, and a growing appetite for authentic cultural expression have created the perfect conditions for Afro-soul to thrive." },
    ],
    category: "Music",
    author: "Finish Media",
    published_at: "2026-11-20T10:00:00Z",
    status: "published",
    sort_order: 1,
  },
  {
    id: "b2",
    slug: "how-to-choose-the-right-talent-for-your-brand",
    title: "How to Choose the Right Talent for Your Brand",
    excerpt:
      "Ambassadorial partnerships can make or break a campaign. Here is our framework for getting it right.",
    cover_image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&h=600&fit=crop",
    content: [
      { type: "paragraph", text: "Choosing the right ambassador is about more than reach. It is about alignment." },
      { type: "heading", text: "1. Values alignment" },
      { type: "paragraph", text: "Your talent should embody your brand values authentically. Audiences can tell when a partnership is forced." },
      { type: "heading", text: "2. Audience overlap" },
      { type: "paragraph", text: "Look at demographics, geography, and engagement — not just follower count." },
    ],
    category: "Brands",
    author: "Finish Media",
    published_at: "2026-10-15T10:00:00Z",
    status: "published",
    sort_order: 2,
  },
  {
    id: "b3",
    slug: "inside-finish-media-live-2026",
    title: "Inside Finish Media Live 2026",
    excerpt:
      "A behind-the-scenes look at what goes into producing our flagship showcase.",
    cover_image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=600&fit=crop",
    content: [
      { type: "paragraph", text: "Finish Media Live is our biggest event of the year. Here is how it comes together." },
      { type: "heading", text: "The planning" },
      { type: "paragraph", text: "Six months of coordination across talent, production, logistics, and promotion." },
    ],
    category: "Events",
    author: "Finish Media",
    published_at: "2026-09-28T10:00:00Z",
    status: "published",
    sort_order: 3,
  },
];

export const DEFAULT_SETTINGS = {
  hero_headline: "Your Number 1 Talent Management Platform",
  hero_subtext:
    "Representing elite musicians, dancers, actors, models, and creative artists. We bring exceptional talent closer to global opportunities.",
  manifesto:
    "Finish Media is a full-service talent management agency dedicated to discovering, developing, and deploying exceptional creative talent across global stages. From roster management to event production, promotions, and ambassadorial partnerships, we are the bridge between talent and opportunity.",
  instagram_url: "https://www.instagram.com/finish_media",
  facebook_url: "https://www.facebook.com/finishmedia",
  youtube_url: "https://www.youtube.com/@finishmedia",
  twitter_url: "https://twitter.com/finish_media",
};
