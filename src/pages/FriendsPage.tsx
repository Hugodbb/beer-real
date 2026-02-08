import { USERS } from '../data/mock';
import { UserPlus } from 'lucide-react';

export const FriendsPage = () => {
    return (
        <div className="p-4 space-y-6">
            <h1 className="text-2xl font-bold text-[#eef1f5]">Friends</h1>

            <div className="space-y-4">
                {USERS.map(user => (
                    <div key={user.id} className="flex items-center justify-between bg-[#1f2226] p-4 rounded-lg border border-[#2a2e33]">
                        <div className="flex items-center gap-3">
                            <img src={user.avatarUrl} alt={user.username} className="w-12 h-12 rounded-full" />
                            <div>
                                <p className="font-bold text-[#eef1f5]">{user.name}</p>
                                <p className="text-sm text-[#99aabb]">@{user.username}</p>
                            </div>
                        </div>
                        <button className="flex items-center gap-1 bg-[#2a2e33] hover:bg-[#333a45] text-[#eef1f5] px-3 py-1.5 rounded-full text-sm font-semibold transition-colors">
                            <UserPlus size={16} />
                            Follow
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
