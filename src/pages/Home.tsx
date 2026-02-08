
import { CHECK_INS, USERS, BEERS, BARS } from '../data/mock';
import type { CheckIn } from '../types';
import { Star } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const ActivityItem = ({ checkIn }: { checkIn: CheckIn }) => {
    const user = USERS.find(u => u.id === checkIn.userId);
    const beer = BEERS.find(b => b.id === checkIn.beerId);
    const bar = BARS.find(b => b.id === checkIn.barId);

    if (!user || !beer || !bar) return null;

    return (
        <div className="bg-[#1f2226] p-4 rounded-lg shadow-sm border border-[#2a2e33]">
            <div className="flex items-center gap-3 mb-3">
                <img src={user.avatarUrl} alt={user.username} className="w-10 h-10 rounded-full bg-gray-700" />
                <div>
                    <p className="text-sm">
                        <span className="font-bold text-[#eef1f5]">{user.name}</span> drank <span className="font-bold text-[#ff8c00]">{beer.name}</span>
                    </p>
                    <p className="text-xs text-[#99aabb]">at {bar.name} • {formatDistanceToNow(new Date(checkIn.timestamp))} ago</p>
                </div>
            </div>

            {checkIn.photoUrl && (
                <div className="mb-3 rounded-lg overflow-hidden">
                    <img src={checkIn.photoUrl} alt="Check-in" className="w-full h-48 object-cover" />
                </div>
            )}

            <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(checkIn.rating) ? "fill-[#ff8c00] text-[#ff8c00]" : "text-gray-600"}
                    />
                ))}
            </div>

            {checkIn.comment && (
                <p className="text-sm text-[#eef1f5] italic">"{checkIn.comment}"</p>
            )}
        </div>
    );
}

export const Home = () => {
    return (
        <div className="p-4 space-y-6">
            <header className="py-2">
                <h1 className="text-2xl font-bold tracking-tight text-[#eef1f5]">Activity</h1>
            </header>

            <div className="space-y-4">
                {CHECK_INS.map(checkIn => (
                    <ActivityItem key={checkIn.id} checkIn={checkIn} />
                ))}
                {CHECK_INS.length === 0 && (
                    <div className="text-center py-20 text-[#99aabb]">
                        <p>Your feed is empty.</p>
                        <p className="text-sm mt-2">Start following friends or log a beer!</p>
                    </div>
                )}
            </div>
        </div>
    );
};
