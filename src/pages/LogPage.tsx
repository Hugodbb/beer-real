import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { BEERS, BARS } from '../data/mock';
import { Star, Camera, Check } from 'lucide-react';
import { clsx } from 'clsx';

export const LogPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const initialBeerId = searchParams.get('beer');
    const initialBarId = searchParams.get('bar');

    const [beerId, setBeerId] = useState(initialBeerId || '');
    const [barId, setBarId] = useState(initialBarId || '');
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState('');
    const [photo, setPhoto] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would send data to backend
        console.log({ beerId, barId, rating, review, photo });
        alert("Beer logged! (Mock)");
        navigate('/');
    };

    const handlePhotoUpload = () => {
        // Mock photo upload
        const mockPhoto = "https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?q=80&w=2070&auto=format&fit=crop";
        setPhoto(mockPhoto);
    }

    return (
        <div className="p-4 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-[#eef1f5]">Log a Beer</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Beer Selection */}
                <div>
                    <label className="block text-sm font-medium text-[#99aabb] mb-1">Beer</label>
                    <select
                        value={beerId}
                        onChange={e => setBeerId(e.target.value)}
                        className="w-full bg-[#1f2226] border border-[#2a2e33] rounded p-3 text-[#eef1f5] focus:outline-none focus:border-[#ff8c00]"
                    >
                        <option value="">Select a beer...</option>
                        {BEERS.map(b => (
                            <option key={b.id} value={b.id}>{b.name} ({b.brewery})</option>
                        ))}
                    </select>
                </div>

                {/* Bar Selection */}
                <div>
                    <label className="block text-sm font-medium text-[#99aabb] mb-1">Location</label>
                    <select
                        value={barId}
                        onChange={e => setBarId(e.target.value)}
                        className="w-full bg-[#1f2226] border border-[#2a2e33] rounded p-3 text-[#eef1f5] focus:outline-none focus:border-[#ff8c00]"
                    >
                        <option value="">Select a location...</option>
                        {BARS.map(b => (
                            <option key={b.id} value={b.id}>{b.name}</option>
                        ))}
                    </select>
                </div>

                {/* Rating */}
                <div>
                    <label className="block text-sm font-medium text-[#99aabb] mb-2">Rating</label>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                onClick={() => setRating(star)}
                                className="focus:outline-none transition-transform active:scale-90"
                            >
                                <Star
                                    size={32}
                                    className={clsx(
                                        "transition-colors",
                                        star <= rating ? "fill-[#ff8c00] text-[#ff8c00]" : "text-[#2a2e33] hover:text-[#445566]"
                                    )}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Review */}
                <div>
                    <label className="block text-sm font-medium text-[#99aabb] mb-1">Review</label>
                    <textarea
                        value={review}
                        onChange={e => setReview(e.target.value)}
                        rows={4}
                        placeholder="How was it? Tasting notes..."
                        className="w-full bg-[#1f2226] border border-[#2a2e33] rounded p-3 text-[#eef1f5] focus:outline-none focus:border-[#ff8c00]"
                    />
                </div>

                {/* Photo */}
                <div>
                    <button
                        type="button"
                        onClick={handlePhotoUpload}
                        className="flex items-center gap-2 text-[#99aabb] hover:text-[#eef1f5] transition-colors"
                    >
                        <Camera size={20} />
                        {photo ? "Change Photo" : "Add Photo"}
                    </button>
                    {photo && (
                        <div className="mt-3 relative inline-block">
                            <img src={photo} alt="Preview" className="h-32 rounded-lg border border-[#2a2e33]" />
                            <div className="absolute top-1 right-1 bg-green-500 rounded-full p-0.5">
                                <Check size={12} className="text-white" />
                            </div>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-[#ff8c00] text-black font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/20"
                >
                    Lag It
                </button>
            </form>
        </div>
    );
};
