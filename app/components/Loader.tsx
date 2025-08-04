
"use client"
    import gsap from "gsap";
    import React, { useEffect, useRef } from "react";
    import { useDispatch } from "react-redux";
    import { updateLoaderComplete } from "../store/reducer";

    const Loader = () => {
        const dispatch = useDispatch();
        const svgRef = useRef<SVGSVGElement | null>(null);
        const divRef = useRef<HTMLDivElement | null>(null);

        // ANIMATE TEXT 
        useEffect(() => {
            if (!svgRef.current) {
                console.error("SVG element not found");
                return;
            }

            // Select all path and polyline elements within the SVG
            const elements = svgRef.current.querySelectorAll<SVGPathElement | SVGPolylineElement>('path, polyline');

            if (elements.length === 0) {
                console.error("No paths or polylines found in the SVG");
                return;
            }

            console.log("SVG elements found:", elements);

            gsap.to(svgRef.current, {
                opacity: 1,
            });

            // Loop through each element and set up the animation
            elements.forEach((element) => {
                const length = element.getTotalLength();
                gsap.set(element, {
                    strokeDasharray: length,
                    strokeDashoffset: length,
                    opacity: 1,
                });
            });

            // Create GSAP timeline
            const tl = gsap.timeline({
                onComplete: () => {
                    console.log("SVG animation complete");
                    animateHomepage();
                },
            });

            // Sequentially animate each path/polyline with stagger
            tl.to(elements, {
                strokeDashoffset: 0,
                fill: '#FFFFFF',
                duration: 2.5,
                ease: "expo.inOut",
                stagger: 0.3, // Stagger the animations
            });

        }, []);

        const animateHomepage = () => {
            if (!divRef.current || !svgRef.current) {
                console.error("Div or SVG not found for homepage animation");
                return;
            }

            // Create timeline for homepage animation
            const tl = gsap.timeline({
                onComplete: () => {
                    console.log("Homepage animation complete");
                    dispatch(updateLoaderComplete(true));
                },
            });

            // Animate Loader disappearance
            tl.to(svgRef.current, {
                // opacity: 0,
                duration: 1,
            })
            .to(divRef.current, {
                height: 0,
                opacity: 0,
                duration: 1,
                display:"none",
                ease: "expo.inOut",
            });
        };

        return (
            <div ref={divRef} className="w-full loader  h-screen fixed flex items-center justify-center z-50 bg-[#1a1d1f] left-0 top-0">
                <svg className="opacity-0" ref={svgRef} xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 2048 613" width="1280" height="1280">
                    <path transform="translate(596,261)" d="m0 0 6 2 4 4 1 7-14 73-9 51-1 3 9 2 10 5 1 2-16-1-5-1-3 23-4 33-2 29v14l2 13v9l-5 6-5 1v-11l1-22-4-16-7-11-9-10-13-10-14-8-18-8-28-11-3 4-13 25-10 19-8 15-13 28-12 26-9 21-2 4-3 1-2-4 12-31 16-35 23-46 12-22 5-9-9-3-6-4-1-6 5-5 9-4 16-2 2-5 15-26 20-30 9-12 11-14 12-14 15-16 11-10 15-11zm0 5-10 9-8 7-9 10-8 8-9 11-10 11-11 14-10 13-13 18-20 32v2h89l2-5 10-56 13-64v-8l-2-2zm-82 141-27 1-5 2-6 11v3l37 16 16 8 16 10 13 12 7 11 3 3 4-42 4-28v-7zm-40 2-14 3-3 1 1 3 9 4h3l5-9z" fill="none" />
                    <path transform="translate(760,274)" d="m0 0 6 1v9l-13 40-14 50-11 42-1 2 8-7 10-9 6-3h7l3 4v11l24-9 28-8 18-4h16l5 5 1 4-5-2-2-2-6 1-11 7-8 8-3 7 16-7 16-8 5-1 2 4-1 5v10l4 3 9 1 16-4 25-10 25-12 19-10 5-5 4 2h13l15-3h6l2 2-1 5-4 6-8 7-23 15-3 2 1 1 26 2 17 3 16 5 1 4-28-5-22-2-18-1-5-2 1-4 15-11 21-14 8-7 1-2-16 4-6 1h-14l-19 11-26 13-19 8-17 6-5 1h-13l-7-4-3-7v-7l1-4-16 8-11 5-6 1-4-3v-6l6-10 8-7-8 1-30 8-21 7-8 4-6 12-9 10-8 4-6 1-4-2-1-4 5-8 9-8 13-8 1-10-7 1-11 10-8 6h-4l-1-2 1-15-13 10-17 10-17 8-18 6-15 2-5-2-3-5 1-10 6-15-11-6-3-5v-10l4-7 5-3h7l3 3v6l-6 9-5 2v2l6 2 8 5-5 13-3 7-1 7h9l18-4 19-8 15-8 16-11 7-6 16-66 11-41 6-16zm-118 110-6 5-2 5v3l4-1 5-6 1-6zm186 14m-79 27-9 6-8 7v3l5-1 9-7 4-6z" fill="none" />
                    <path transform="translate(1268,230)" d="m0 0 2 2-4 6-13 11-14 10-13 10-16 12-14 11-16 13-28 24-17 16-16 16-7 8-8 10-7 46 4 1h46l36-4 31-6 20-6 5-2h3l-1 3-15 7-24 7-26 5-23 3-15 1h-22l-20-2-8 46-2 5-5-1 9-46 1-6-9-2-5-3-2-3v-8l3-10 9-16 12-16 3-20 12-100 2-15 1-2 4 1 3 5-7 50-10 68v3l10-10 7-8 17-17 8-7 14-13 11-9 10-9 14-11 15-12 17-12 22-14zm-172 158-10 16-5 11v6l5 3 6 1 1-1 5-36z" fill="none" />
                    <path transform="translate(1291,249)" d="m0 0 4 1 1 7-7 18-6 27-9 48-6 44-1 13 17-12 10-5h5l2 2 2 15 1 2h7l16-5 23-11 17-10 12-7 8-2 6 1 4 5-1 4-4-4-7 1-9 5-9 8-4 8 13-5 15-8 6-2 5 1-1 7v10l2 3 3 1h12l16-5 20-8 29-14 17-9 5-4 2 1v7l-3 13 28-14h7l3 3 3 17 9-1 21-7 32-15 16-7 3 1-2 4-24 12-29 13-21 6h-8l-5-4-1-3-1-13-9 3-17 9-9 1-3-4 2-12-22 12-27 13-23 9-12 3h-10l-6-3-4-5-1-3v-11l-16 8-11 5h-7l-2-2v-7l1-4-21 12-11 5-15 4h-9l-6-5-2-13-14 7-18 12-3-1v-16l5-40 7-43 8-38 5-18 5-10z" fill="none" />
                </svg>
            </div>
        );
    };

    export default Loader;
