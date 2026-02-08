export interface User {
    id: string;
    username: string;
    avatarUrl: string;
    name: string;
}

export interface Beer {
    id: string;
    name: string;
    brewery: string;
    style: string;
    abv: number; // Alcohol by Volume
    imageUrl?: string;
}

export interface Bar {
    id: string;
    name: string;
    address: string;
    coordinates: [number, number]; // [lat, lng]
    beersAvailable: string[]; // List of Beer IDs
}

export interface CheckIn {
    id: string;
    userId: string;
    beerId: string;
    barId: string;
    rating: number; // 0.5 to 5.0
    comment?: string;
    photoUrl?: string; // User uploaded photo
    timestamp: string; // ISO string
}
