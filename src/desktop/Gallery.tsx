import { useEffect, useState } from "react";
import type { ProjectImage } from "./content/projects";
import "./css/Gallery.css";

interface GalleryProps {
    images: readonly ProjectImage[];
}

export function Gallery({images}: GalleryProps) {
    const [index, setIndex] = useState(0);

    const count = images.length;
    const hasMultiple = count > 1;

    function showPrev() {
        if (!hasMultiple) return;
        setIndex((i) => (i - 1 + count) % count);
    }

    function showNext() {
        if (!hasMultiple) return;
        setIndex((i) => (i + 1) % count);
    }

    useEffect(() => {
        if (!hasMultiple) return;

        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                setIndex((i) => (i - 1 + count) % count);
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                setIndex((i) => (i + 1) % count);
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [count, hasMultiple]);

    if (count === 0) return null;

    const current = images[index];

    return(
        <figure className="gallery">
            <div className="gallery-stage">
                <button
                    type="button"
                    className="gallery-image-btn"
                    onClick={showNext}
                    disabled={!hasMultiple}
                >
                    <img src={current.src} alt={current.alt} />
                </button>
            </div>

            <figcaption className="gallery-footer">
                <span className="gallery-caption">{current.caption}</span>

                {hasMultiple && (
                    <div className="gallery-controls">
                        <button
                            type="button"
                            className="gallery-btn"
                            onClick={showPrev}
                        >
                            &lt;
                        </button>
                        <span className="gallery-counter">
                            {index + 1} / {count}
                        </span>
                        <button
                            type="button"
                            className="gallery-btn"
                            onClick={showNext}
                        >
                            &gt;
                        </button>
                    </div>
                )}
            </figcaption>
        </figure>
    )
}