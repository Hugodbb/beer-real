import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Beer, Map, PlusCircle, Users, User } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

const NavItem = ({ to, icon: Icon, label }: { to: string; icon: React.ElementType; label: string }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
                isActive ? "text-[#ff8c00]" : "text-[#99aabb] hover:text-[#eef1f5]"
            )
        }
    >
        <Icon size={24} />
        <span className="text-[10px] uppercase tracking-wider font-semibold">{label}</span>
    </NavLink>
);

export const Layout = () => {
    return (
        <div className="flex flex-col h-screen bg-[#141414] text-[#eef1f5]">
            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-20 no-scrollbar">
                <Outlet />
            </main>

            {/* Bottom Navigation Bar (Mobile First) */}
            <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#1f2226] border-t border-[#2a2e33] flex items-center justify-around z-50 safe-area-bottom">
                <NavItem to="/" icon={Beer} label="Home" />
                <NavItem to="/map" icon={Map} label="Map" />
                <div className="relative -top-5">
                    <NavLink to="/log" className="flex items-center justify-center w-14 h-14 rounded-full bg-[#ff8c00] text-black shadow-lg shadow-orange-900/50 border-4 border-[#141414]">
                        <PlusCircle size={28} />
                    </NavLink>
                </div>
                <NavItem to="/friends" icon={Users} label="Friends" />
                <NavItem to="/profile" icon={User} label="Profile" />
            </nav>
        </div>
    );
};
