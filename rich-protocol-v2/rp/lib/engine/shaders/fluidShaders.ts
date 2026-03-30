/**
 * RPC-Engine: Advanced Fluid Dynamics
 * Simulates real-time refraction and deep watermorphism blurs 
 * directly interfacing with the `/affiliate` rain physics.
 */

export const FLUID_VERTEX = `#version 300 es
layout(location = 0) in vec3 aPosition;

uniform mat4 uModelMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform float uTime;

out vec2 vUv;
out vec3 vDropPos;

void main() {
    vUv = aPosition.xy * 0.5 + 0.5;
    
    // Simulate drop descent
    vec3 pos = aPosition;
    pos.y = mod(pos.y - uTime * 5.0, 20.0) - 10.0;
    
    vDropPos = pos;
    gl_Position = uProjectionMatrix * uViewMatrix * uModelMatrix * vec4(pos, 1.0);
}
`;

export const FLUID_FRAGMENT = `#version 300 es
precision highp float;

in vec2 vUv;
in vec3 vDropPos;

uniform float uTime;

out vec4 fragColor;

void main() {
    float dist = length(vDropPos.xy);
    
    // Sharp liquid specularity
    float specular = pow(max(0.0, 1.0 - dist * 4.0), 5.0);
    
    vec3 liquidGold = vec3(1.0, 0.84, 0.0);
    vec3 highlight = vec3(1.0, 1.0, 1.0);
    
    vec3 finalColor = mix(liquidGold, highlight, specular);
    
    // Trail dissolving factor
    float trail = exp(-abs(vDropPos.y) * 0.5);

    fragColor = vec4(finalColor, trail * 0.8);
}
`;
