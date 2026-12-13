import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, close }) {
    if (!message) return null;

    return (
        <div className="toast">
            <CheckCircle2 size={18} />
            {message}
            <button onClick={close}>
                <X size={15} />
            </button>
        </div>
    );
}