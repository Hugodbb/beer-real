import { MapComponent } from '../components/MapComponent';
import { BARS } from '../data/mock';

export const MapPage = () => {
    return (
        <div className="h-full w-full">
            <MapComponent bars={BARS} />
        </div>
    );
};
