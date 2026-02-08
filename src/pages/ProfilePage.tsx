import { USERS, CHECK_INS } from '../data/mock';
import { Settings, Share2, Beer, MapPin, Star } from 'lucide-react';

export const ProfilePage = () => {
    // Mock current user as 'u2' (Sarah) for demo
    const currentUser = USERS[1];
    const userCheckIns = CHECK_INS.filter(c => c.userId === currentUser.id);
    const uniqueBeers = new Set(userCheckIns.map(c => c.beerId)).size;
    const uniqueBars = new Set(userCheckIns.map(c => c.barId)).size;

    return (
        <div className="p-4 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#eef1f5]">@{currentUser.username}</h1>
                <div className="flex gap-2">
                    <button className="p-2 text-[#99aabb] hover:text-[#eef1f5]"><Share2 size={24} /></button>
                    <button className="p-2 text-[#99aabb] hover:text-[#eef1f5]"><Settings size={24} /></button>
                </div>
            </div>

            {/* Profile Info */}
            <div className="flex items-center gap-4 mb-6">
                <img src={currentUser.avatarUrl} alt={currentUser.username} className="w-20 h-20 rounded-full border-2 border-[#ff8c00]" />
                <div>
                    <h2 className="text-xl font-bold text-[#eef1f5]">{currentUser.name}</h2>
                    <p className="text-[#99aabb]">Beer enthusiast & explorer.</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#1f2226] p-3 rounded-lg border border-[#2a2e33]">
                    <Beer className="mx-auto text-[#ff8c00] mb-1" size={20} />
                    <p className="text-xl font-bold text-[#eef1f5]">{uniqueBeers}</p>
                    <p className="text-xs text-[#99aabb] uppercase tracking-wider">Beers</p>
                </div>
                <div className="bg-[#1f2226] p-3 rounded-lg border border-[#2a2e33]">
                    <MapPin className="mx-auto text-[#ff8c00] mb-1" size={20} />
                    <p className="text-xl font-bold text-[#eef1f5]">{uniqueBars}</p>
                    <p className="text-xs text-[#99aabb] uppercase tracking-wider">Places</p>
                </div>
                <div className="bg-[#1f2226] p-3 rounded-lg border border-[#2a2e33]">
                    <Star className="mx-auto text-[#ff8c00] mb-1" size={20} />
                    <p className="text-xl font-bold text-[#eef1f5]">{userCheckIns.length}</p>
                    <p className="text-xs text-[#99aabb] uppercase tracking-wider">Reviews</p>
                </div>
            </div>

            {/* Recent Activity Section */}
            <div className="pt-4">
                <h3 className="text-lg font-bold text-[#eef1f5] mb-4">Recent Activity</h3>
                <p className="text-[#99aabb] text-sm italic">Same as home feed...</p>
            </div>
        </div>
    );
};
