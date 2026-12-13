import { Leaf } from 'lucide-react';

export default function Logo() {
    return (
        <div className="brand">
            <div className="brand-mark">
                <Leaf size={39} />
            </div>
            <div>
                <div className="brand-name">KasirKita</div>
                <div className="brand-sub">Toko Pakan</div>
            </div>
        </div>
    );
}