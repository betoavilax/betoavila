import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned hero section that scrubs a background video / headline reveal against scroll,
 * evoking a broadcast title sequence.
 */
export default function Hero() {
	const sectionRef = useRef<HTMLElement | null>(null);
	const videoRef = useRef<HTMLVideoElement | null>(null);
	const headlineRef = useRef<HTMLHeadingElement | null>(null);

	useEffect(() => {
		const section = sectionRef.current;
		const video = videoRef.current;
		const headline = headlineRef.current;
		if (!section || !headline) return;

		const ctx = gsap.context(() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: section,
					start: 'top top',
					end: '+=150%',
					scrub: 0.6,
					pin: true,
				},
			});

			tl.to(headline, { yPercent: -40, opacity: 0.15, ease: 'none' }, 0);

			if (video) {
				const setVideoTime = (progress: number) => {
					if (video.duration) {
						video.currentTime = video.duration * progress;
					}
				};
				tl.to(
					{ progress: 0 },
					{
						progress: 1,
						ease: 'none',
						onUpdate: function () {
							setVideoTime(this.targets()[0].progress);
						},
					},
					0,
				);
			}
		}, section);

		return () => ctx.revert();
	}, []);

	return (
		<section ref={sectionRef} id="top" className="relative h-screen w-full overflow-hidden bg-ink">
			<video
				ref={videoRef}
				className="absolute inset-0 h-full w-full object-cover opacity-60"
				muted
				playsInline
				preload="auto"
				src="/videos/hero-reel.mp4"
			/>
			<div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink" />
			<div className="relative z-10 flex h-full flex-col items-start justify-end px-6 md:px-10 pb-16">
				<span className="font-mono text-xs tracking-widest uppercase text-signal mb-4">
					Design &amp; Motion — Reel 2026
				</span>
				<h1
					ref={headlineRef}
					className="text-[13vw] md:text-[9vw] leading-[0.85] font-bold uppercase tracking-tight"
				>
					Beto
					<br />
					Avila
				</h1>
			</div>
		</section>
	);
}
