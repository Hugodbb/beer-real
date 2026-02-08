import { useParams, NavLink } from 'react-router-dom';
import { BARS, BEERS } from '../data/mock';
import { ArrowLeft, MapPin } from 'lucide-react';


export const BarDetails = () => {
    const { id } = useParams<{ id: string }>();
    const bar = BARS.find(b => b.id === id);

    if (!bar) {
        return <div className="p-4 text-center">Bar not found</div>;
    }

    const beers = BEERS.filter(b => bar.beersAvailable.includes(b.id));

    return (
        <div className="p-4 space-y-4">
            <div className="flex items-center gap-2 mb-4">
                <NavLink to="/map" className="p-2 -ml-2 text-gray-400 hover:text-white">
                    <ArrowLeft size={24} />
                </NavLink>
                <h1 className="text-2xl font-bold">{bar.name}</h1>
            </div>

            <div className="bg-[#1f2226] p-4 rounded-lg flex items-start gap-3 text-gray-400 mb-6">
                <MapPin size={20} className="mt-1 shrink-0" />
                <p>{bar.address}</p>
            </div>

            <h2 className="text-lg font-bold border-b border-[#2a2e33] pb-2 mb-4">On Tap</h2>

            <div className="space-y-3">
                {beers.map(beer => (
                    <div key={beer.id} className="flex gap-4 p-3 rounded-lg bg-[#1f2226] border border-[#2a2e33]">
                        {beer.imageUrl ? (
                            <img src={beer.imageUrl} alt={beer.name} className="w-12 h-16 object-contain bg-white rounded p-1" />
                        ) : (
                            <div className="w-12 h-16 bg-[#2a2e33] rounded flex items-center justify-center text-xs text-gray-500">No Img</div>
                        )}
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-[#eef1f5]">{beer.name}</h3>
                                <span className="text-xs bg-[#2a2e33] px-2 py-0.5 rounded text-[#99aabb]">{beer.abv}%</span>
                            </div>
                            <p className="text-sm text-[#99aabb]">{beer.brewery}</p>
                            <p className="text-xs text-[#667788] mt-1">{beer.style}</p>
                        </div>
                        <NavLink to={`/log?beer=${beer.id}&bar=${bar.id}`} className="self-center bg-[#ff8c00] text-black px-3 py-1.5 rounded text-sm font-bold shadow-lg shadow-orange-900/20">
                            + Log
                        </NavLink>
                    </div>
                ))}
            </div>
        </div>
    );
};
