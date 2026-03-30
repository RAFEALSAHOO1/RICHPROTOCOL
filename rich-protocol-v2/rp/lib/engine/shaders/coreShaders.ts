/**
 * RPC-Engine: Core Shaders
 * Standard Vertex and cinematic lighting fragment calculations.
 */

export const CORE_VERTEX = `#version 300 es
layout(location = 0) in vec3 aPosition;

uniform mat4 uModelMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform float uTime;

out vec3 vWorldPos;
out vec2 vUv;

void main() {
    // Generate organic breathing math for base nodes
    vec3 pos = aPosition;
    pos.y += sin(pos.x * 2.0 + uTime) * 0.05;
    
    vec4 worldPosition = uModelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    
    // Auto-map UVs based on world bounds
    vUv = pos.xy * 0.5 + 0.5;

    gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;
}
`;

export const CORE_FRAGMENT = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec2 vUv;

uniform float uTime;
uniform vec3 uColor;

out vec4 fragColor;

void main() {
    // Distance-based fog dropoff for raw cinematic depth of field
    float dist = length(vWorldPos);
    float alpha = exp(-dist * 0.08); // Exponential fog

    // Liquid gold emission pulse
    float pulse = (sin(uTime * 2.0 - length(vWorldPos)) * 0.5 + 0.5);
    vec3 emission = mix(uColor, vec3(1.0, 0.84, 0.0), pulse * 0.3); // Liquid gold hue mixing

    fragColor = vec4(emission, alpha);
}
`;
