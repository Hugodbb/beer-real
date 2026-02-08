import type { Bar, Beer, CheckIn, User } from '../types';

export const USERS: User[] = [
    {
        id: 'u1',
        username: 'beer_explorer',
        name: 'Hugo',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hugo',
    },
    {
        id: 'u2',
        username: 'hop_head',
        name: 'Sarah',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
];

export const BEERS: Beer[] = [
    {
        id: 'b1',
        name: 'Punk IPA',
        brewery: 'BrewDog',
        style: 'IPA',
        abv: 5.6,
        imageUrl: 'https://images.punkapi.com/v2/192.png',
    },
    {
        id: 'b2',
        name: 'Guinness Draught',
        brewery: 'Guinness',
        style: 'Stout',
        abv: 4.2,
        imageUrl: 'https://www.guinness.com/content-images/guinness-draught-pint.png',
    },
    {
        id: 'b3',
        name: 'Hazy Jane',
        brewery: 'BrewDog',
        style: 'NEIPA',
        abv: 5.0,
    },
    {
        id: 'b4',
        name: 'Chouffe',
        brewery: 'Brasserie d\'Achouffe',
        style: 'Belgian Strong Ale',
        abv: 8.0,
    },
];

export const BARS: Bar[] = [
    {
        id: 'bar1',
        name: 'The Crafty Pint',
        address: '12 Rue de la Soif, Paris',
        coordinates: [48.8566, 2.3522],
        beersAvailable: ['b1', 'b3', 'b4'],
    },
    {
        id: 'bar2',
        name: 'O\'Sullivans',
        address: 'Place de la Bastille, Paris',
        coordinates: [48.8530, 2.3690],
        beersAvailable: ['b2', 'b4'],
    },
    {
        id: 'bar3',
        name: 'BrewPub Central',
        address: 'Le Marais, Paris',
        coordinates: [48.8600, 2.3600],
        beersAvailable: ['b1', 'b2', 'b3', 'b4'],
    },
];

export const CHECK_INS: CheckIn[] = [
    {
        id: 'c1',
        userId: 'u2',
        beerId: 'b1',
        barId: 'bar1',
        rating: 4.5,
        comment: 'Always a classic. Fresh keg!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    },
    {
        id: 'c2',
        userId: 'u2',
        beerId: 'b4',
        barId: 'bar2',
        rating: 5.0,
        comment: 'Best Chouffe in town.',
        photoUrl: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=2070&auto=format&fit=crop',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    },
];
