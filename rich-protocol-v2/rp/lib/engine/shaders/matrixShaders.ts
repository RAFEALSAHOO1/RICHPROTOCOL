/**
 * RPC-Engine: Infinite Grid Matrix
 * Dedicated shaders for the `/trading` environment, rendering an infinite perspective wireframe
 * populated with simulated live ticking data pillars.
 */

export const MATRIX_VERTEX = `#version 300 es
layout(location = 0) in vec3 aPosition;

uniform mat4 uModelMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform float uTime;

out vec3 vWorldPos;
out vec2 vUv;

void main() {
    vec3 pos = aPosition;
    
    // Create an infinite rolling effect by shifting Z natively based on uTime
    pos.z = mod(pos.z + uTime * 2.0, 10.0) - 5.0;

    vec4 worldPosition = uModelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vUv = aPosition.xy;

    gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;
}
`;

export const MATRIX_FRAGMENT = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec2 vUv;

uniform float uTime;

out vec4 fragColor;

void main() {
    vec3 gridColor = vec3(0.0, 0.0, 0.0);
    vec3 lineColor = vec3(1.0, 0.84, 0.0); // Gold

    // Generate strict grid lines mathematically
    float gridLineX = abs(fract(vWorldPos.x * 2.0) - 0.5) < 0.02 ? 1.0 : 0.0;
    float gridLineZ = abs(fract(vWorldPos.z * 2.0) - 0.5) < 0.02 ? 1.0 : 0.0;

    float isLine = max(gridLineX, gridLineZ);
    
    // Depth fade
    float depthAlpha = exp(-length(vWorldPos) * 0.15);

    // Neon glow pulse running along the lines
    float glow = (sin(vWorldPos.x * 5.0 + uTime * 3.0) * 0.5 + 0.5);
    vec3 finalGlow = mix(lineColor * 0.2, lineColor * 1.5, glow);

    fragColor = vec4(finalGlow, isLine * depthAlpha);
}
`;
