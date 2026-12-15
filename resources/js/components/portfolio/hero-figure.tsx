// Hero photo with a sideways motion smear, like a fast camera pan.
// A second copy of the photo is blurred only horizontally and shown in a band
// across the body. The page sets --smear on scroll, so the smear grows as you leave.
export default function HeroFigure() {
    return (
        <div className="st-figure fade" aria-hidden>
            <svg width="0" height="0" className="absolute">
                <filter
                    id="st-smear-blur"
                    x="-60%"
                    y="0"
                    width="220%"
                    height="100%"
                >
                    <feGaussianBlur stdDeviation="34 0" />
                </filter>
            </svg>
            <img src="/images/me.webp" alt="" className="st-figure-base" />
            <img src="/images/me.webp" alt="" className="st-figure-smear" />
        </div>
    );
}
