// @ts-nocheck

import NoImage from "./NoImage";

export default function NoImageX({ border, fg, onEdit, services }) {
  return (
    services.map((s) => {
        // Use thumbnail first, then fall back to the first image
        const serviceImage =
            s.thumbnail ||
            (Array.isArray(s.images) && s.images.length > 0
                ? s.images[0]
                : "");
    
        // API status is now "active" or "paused"
        const isActive =
            s.status === "active" || s.status === true;
    
        return (
            <NoImage key={s.id} border={border} fg={fg} isActive={isActive} onEdit={onEdit} s={s} serviceImage={serviceImage} />
        );
    })
  );
}
