const PHOTO = '/images/me.webp';

// The photo, standing in the middle of the hero behind the name.
export function HeroFigure() {
    return (
        <div className="st-figure fade" aria-hidden>
            <img src={PHOTO} alt="" />
        </div>
    );
}

// A motion trail over the name, like the subject moved during the shot.
// Three copies of the photo, blurred only sideways, each further left and fainter.
// It is a separate layer so it can sit on top of the name.
export function HeroSmear() {
    return (
        <div className="st-smear fade" aria-hidden>
            <svg width="0" height="0" className="absolute">
                <filter
                    id="st-smear-blur"
                    x="-50%"
                    y="0"
                    width="200%"
                    height="100%"
                >
                    <feGaussianBlur stdDeviation="22 0" />
                </filter>
            </svg>
            {[1, 2, 3].map((n) => (
                <img key={n} src={PHOTO} alt="" className={`t${n}`} />
            ))}
        </div>
    );
}
