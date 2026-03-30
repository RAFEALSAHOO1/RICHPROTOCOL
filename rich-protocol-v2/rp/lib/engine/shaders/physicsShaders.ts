/**
 * RPC-Engine: Physics RigidBody & Particle Shaders
 * PBR-lite calculations optimized for massive instancing and collisions.
 */

export const PHYSICS_VERTEX = `#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
// Instanced attributes
layout(location = 2) in vec3 iOffset;
layout(location = 3) in vec4 iRotation; // Quaternion
layout(location = 4) in vec3 iVelocity;

uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix; uniform float uTime;

out vec3 vNormal;
out vec3 vWorldPos;
out float vSpeed;

// Quaternion rotation utility
vec3 rotateVectorByQuaternion(vec3 v, vec4 q) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}

void main() {
    // Apply instanced rotation
    vec3 rotatedPos = rotateVectorByQuaternion(aPosition, iRotation);
    vec3 worldPos = rotatedPos + iOffset;
    
    vNormal = rotateVectorByQuaternion(aNormal, iRotation);
    vWorldPos = worldPos;
    vSpeed = length(iVelocity);

    // Apply speed stretch (motion blur vertex morphing)
    if (vSpeed > 10.0) {
        vec3 dir = normalize(iVelocity);
        worldPos += dir * dot(rotatedPos, dir) * (vSpeed * 0.01);
    }

    gl_Position = uProjectionMatrix * uViewMatrix * vec4(worldPos, 1.0);
}
`;

export const PHYSICS_FRAGMENT = `#version 300 es
precision highp float;

in vec3 vNormal;
in vec3 vWorldPos;
in float vSpeed;

uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform vec3 uAmbientColor;
uniform vec3 uMaterialBase;

out vec4 fragColor;

void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(-vWorldPos); // Assuming camera at origin in view space
    
    // Diffuse Lighting (Lambert)
    float diff = max(dot(normal, normalize(uLightDir)), 0.0);
    vec3 diffuse = diff * uLightColor;
    
    // Specular Lighting (Blinn-Phong)
    vec3 halfVector = normalize(normalize(uLightDir) + viewDir);
    float spec = pow(max(dot(normal, halfVector), 0.0), 32.0); // Shininess
    vec3 specular = spec * uLightColor * 0.5; // Specular intensity
    
    // Velocity-based heat emission (RigidBodies heat up when moving fast)
    vec3 heatEmission = vec3(1.0, 0.3, 0.0) * clamp((vSpeed - 15.0) * 0.05, 0.0, 1.0);

    vec3 finalColor = (uAmbientColor + diffuse) * uMaterialBase + specular + heatEmission;
    
    fragColor = vec4(finalColor, 1.0);
}
`;
