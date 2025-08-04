import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function SkillsAnimation() {
    const slider = useRef<HTMLDivElement | null>(null);
    const [scrollDirection, setScrollDirection] = useState<'left' | 'right'>('left');

    // Images array with paths from the public directory
    const baseImages = [
        '/assets/images/HtmlImg.webp',
        '/assets/images/githubImg.webp',
        '/assets/images/CssImg.webp',
        '/assets/images/JsImg.webp',
        '/assets/images/TsImg.webp',
        '/assets/images/tailwindImg.png',
        '/assets/images/NodeJsImg.webp',
        '/assets/images/MongoDBImg.webp',
        '/assets/images/ReactImg.png',
        '/assets/images/NextImg.png',
        '/assets/images/BootstrapImg.png',
        '/assets/images/MuiImg.png',
        '/assets/images/GsapImg.webp',
    ];

    const images = Array(7).fill(baseImages).flat();

    useEffect(() => {
        if (slider.current) {
            const sliderElement = slider.current as HTMLDivElement;
            const sliderWidth = sliderElement.scrollWidth / 2; // Half the scroll width for smooth looping

            // Clear any previous animations
            gsap.killTweensOf(sliderElement);

            // Set initial position
            gsap.set(sliderElement, { x: 0 });

            // Create a smooth infinite scroll animation
            gsap.to(sliderElement, {
                x: scrollDirection === 'left' ? `-=${sliderWidth}` : `+=${sliderWidth}`,
                duration: 100, // Increase duration for a smoother transition
                ease: "linear", // Linear easing for a constant speed
                repeat: -1, // Infinite repeat
                modifiers: {
                    x: (x: string) => `${parseFloat(x) % sliderWidth}px`, // Smoothly wrap the position
                },
            });
        }
    }, [scrollDirection]);

    return (
        <div className='w-full flex items-center whitespace-nowrap py-6 lg:py-10 overflow-hidden'>
            <div ref={slider} className='flex gap-10 lg:gap-20'>
                {images.map((imgSrc, index) => (
                    <div key={index} className='shrink-0 mx-4 flex gap-4 lg:gap-32'>
                        <div className="h-14 w-14 cursor-pointer hover:scale-125 transition-all duration-300 relative">
                            <Image src={imgSrc} alt={`Skill image ${index + 1}`} layout="fill" objectFit="contain" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
