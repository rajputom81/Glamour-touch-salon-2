export const SERVICES = [
    { id: 'haircut', name: 'Hair Cut', duration: 45, description: 'Styling, Haircut and wash' },
    { id: 'haircare', name: 'Hair Care', duration: 60, description: 'Shampoo, deep conditioning, and masks' },
    { id: 'styling', name: 'Blowout & Styling', duration: 45, description: 'Blowout, waves, and elegant styling' },
    { id: 'color', name: 'Hair Color', duration: 120, description: 'Root touch-up and global coloring' },
    { id: 'highlights', name: 'Highlights & Balayage', duration: 180, description: 'Ombre, balayage, and full highlights' },
    { id: 'treatment', name: 'Texture & Treatments', duration: 150, description: 'Keratin, protein, and smoothening' }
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
