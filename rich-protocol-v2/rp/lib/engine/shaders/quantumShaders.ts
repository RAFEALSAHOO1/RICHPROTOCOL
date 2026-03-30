/**
 * RPC-Engine: Quantum Shaders
 * Handles GPU-accelerated visualizations of Entanglement and Wavefunction probabilities.
 */

export const QUANTUM_VERTEX = `#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in float aSpinState; // -1, 0, or 1

uniform mat4 uModelMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform float uTime;

out vec3 vWorldPos;
out float vSpinState;
out float vEnergy;

void main() {
    vSpinState = aSpinState;
    
    // Calculate wave-function probability distribution jitter
    vec3 pos = aPosition;
    
    // Superposition (0) creates high jitter, collapsed states (1, -1) stabilize
    float jitter = (1.0 - abs(vSpinState)) * sin(uTime * 10.0 + pos.x * 20.0) * 0.1;
    pos.xyz += jitter;

    vec4 worldPosition = uModelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    
    // Energy metric based on distance from core simulation center
    vEnergy = 1.0 / (1.0 + length(pos) * 0.5);

    gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;
}
`;

export const QUANTUM_FRAGMENT = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in float vSpinState;
in float vEnergy;

uniform float uTime;
uniform vec3 uColorSpinUp;
uniform vec3 uColorSpinDown;
uniform vec3 uColorSuperposition;

out vec4 fragColor;

void main() {
    // Gravitational lensing / probability field glow effect
    float radialAlpha = exp(-length(vWorldPos.xy) * 1.5) * vEnergy;

    vec3 baseColor;
    if (vSpinState > 0.5) {
        baseColor = uColorSpinUp;       // Collapsed UP (e.g., pure Gold)
    } else if (vSpinState < -0.5) {
        baseColor = uColorSpinDown;     // Collapsed DOWN (e.g., Deep Crimson)
    } else {
        baseColor = uColorSuperposition; // Unobserved (e.g., Cyan/White static)
        // Add interference pattern for unobserved waves
        baseColor *= (0.8 + 0.2 * sin(vWorldPos.x * 50.0 - uTime * 20.0));
    }
    
    // High-energy core emission
    float bloom = pow(radialAlpha, 3.0) * 2.0;
    
    fragColor = vec4(baseColor + vec3(bloom), radialAlpha);
}
`;
