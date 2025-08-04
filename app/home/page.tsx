"use client"
import React from 'react';
import { ParallaxProvider, ParallaxBanner, Parallax } from 'react-scroll-parallax';

const ParallaxExample: React.FC = () => {
  return (
    <ParallaxProvider>
      <div style={{ height: '100vh', textAlign: 'center', paddingTop: '50px' }}>
        <h1>React Scroll Parallax Example</h1>

        {/* Simple parallax effect */}
        <Parallax speed={-10}>
          <div style={{ height: '200px', backgroundColor: '#6791FB', color: '#fff' }}>
            <h2>This element moves slower than the scroll</h2>
          </div>
        </Parallax>

        <div style={{ height: '400px' }}>
          <p>Scroll down to see more parallax effects</p>
        </div>

        {/* Parallax banner effect */}
        <ParallaxBanner
          layers={[
            {
              image: 'https://via.placeholder.com/800x600', // Replace with your image URL
              speed: -20,
            },
            {
              speed: -10,
              children: (
                <div style={{ padding: '50px', color: '#fff', textAlign: 'center' }}>
                  <h2>This is a banner with a parallax effect</h2>
                </div>
              ),
            },
          ]}
          style={{ height: '500px' }}
        />

        <div style={{ height: '400px' }}>
          <p>Keep scrolling to see more effects!</p>
        </div>

        {/* Another simple parallax effect */}
        <Parallax speed={5}>
          <div style={{ height: '200px', backgroundColor: '#FF6F61', color: '#fff' }}>
            <h2>This element moves faster than the scroll</h2>
          </div>
        </Parallax> 
      </div>
    </ParallaxProvider>
  );
};

export default ParallaxExample;
