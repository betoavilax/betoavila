import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Hooks Lenis smooth-scroll into GSAP's ScrollTrigger update loop. Renders nothing. */
export default function SmoothScroll() {
	useEffect(() => {
		const lenis = new Lenis({ autoRaf: false });

		lenis.on('scroll', ScrollTrigger.update);

		gsap.ticker.add((time) => {
			lenis.raf(time * 1000);
		});
		gsap.ticker.lagSmoothing(0);

		return () => {
			lenis.destroy();
		};
	}, []);

	return null;
}
