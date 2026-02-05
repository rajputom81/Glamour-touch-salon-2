import image1 from '@/image/1.avif';
import image2 from '@/image/2.avif';
import image3 from '@/image/3.avif';
import image4 from '@/image/4.avif';
import image5 from '@/image/5.avif';
import image6 from '@/image/6.avif';

export const SERVICES = [
    {
        id: 'haircut',
        name: 'Hair Cut',
        image: image1,
        subServices: [
            { id: 'hc_basic', name: 'Basic hair cut / trim', duration: 30, price: '₹300' },
            { id: 'hc_advance', name: 'Advance haircut', duration: 45, price: '₹600' },
            { id: 'hc_artistic', name: 'Artistic haircut', duration: 60, price: '₹800' },
            { id: 'hc_framing', name: 'Face framing / bangs', duration: 30, price: '₹200' }
        ]
    },
    {
        id: 'haircare',
        name: 'Hair Care',
        image: image2,
        subServices: [
            { id: 'hca_wash', name: 'Hair wash', duration: 30, price: '₹500*' },
            { id: 'hca_spa', name: 'Hair spa', duration: 60, price: '₹1100*' },
            { id: 'hca_massage', name: 'Head oil massage', duration: 30, price: '₹300*' },
            { id: 'hca_revival', name: 'Hair revival treatment', duration: 60, price: '₹1500*' },
            { id: 'hca_dandruff', name: 'Dandruff treatment', duration: 45, price: '₹1300' }
        ]
    },
    {
        id: 'styling',
        name: 'Blowout & Styling',
        image: image3,
        subServices: [
            { id: 'st_simple', name: 'Simple blow dry', duration: 30, price: '₹300*' },
            { id: 'st_styled', name: 'Styled blow out', duration: 45, price: '₹500*' },
            { id: 'st_ironing', name: 'Ironing / curls', duration: 60, price: '₹1200*' },
            { id: 'st_volume', name: 'Rollers volume blowout', duration: 60, price: '₹1500*' }
        ]
    },
    {
        id: 'color',
        name: 'Hair Color',
        image: image4,
        subServices: [
            { id: 'co_touchup', name: 'Touch up', duration: 90, price: '₹1700' },
            { id: 'co_global', name: 'Global hair color', duration: 150, price: '₹3500' },
            { id: 'co_correction', name: 'Global color correction', duration: 180, price: '₹3999*' },
            { id: 'co_removal', name: 'Global hair color removal', duration: 120, price: '₹1500' },
            { id: 'co_3d', name: '3D global hair color', duration: 180, price: '₹4499*' }
        ]
    },
    {
        id: 'highlights',
        name: 'Highlights & Balayage',
        image: image5,
        subServices: [
            { id: 'hi_foil', name: 'Per foil', duration: 30, price: '₹300' },
            { id: 'hi_highlights', name: 'Highlights', duration: 180, price: '₹5999*' },
            { id: 'hi_global', name: 'Highlights with global color', duration: 240, price: '₹7999*' },
            { id: 'hi_balayage', name: 'Balayage', duration: 210, price: '₹7999*' },
            { id: 'hi_3d', name: '3D highlights', duration: 210, price: '₹7999*' },
            { id: 'hi_ash', name: 'Ash highlights / balayage', duration: 240, price: '₹8999*' }
        ]
    },
    {
        id: 'treatment',
        name: 'Texture & Treatments',
        image: image6,
        subServices: [
            { id: 'tr_botox', name: 'Brazilian Botox', duration: 150, price: '₹7999' },
            { id: 'tr_nanoplastia', name: 'Nanoplastia', duration: 150, price: '₹6999' },
            { id: 'tr_straightening', name: 'Smoothening / straightening', duration: 180, price: '₹4999*' },
            { id: 'tr_keratin', name: 'Fusion / keratin', duration: 150, price: '₹3999*' }
        ]
    }
];

export const BUSINESS_HOURS = {
    start: "10:30",
    end: "20:00",
    closedDays: [], // Open Monday to Sunday
    days: "Monday – Sunday"
};

export const BOOKING_CONFIG = {
    bufferTime: 15, // minutes between appointments
    maxBookingsPerSlot: 2, // concurrent appointments allowed
    advanceBookingDays: 30 // how far in advance can book
};
