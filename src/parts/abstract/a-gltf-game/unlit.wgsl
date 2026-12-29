struct Camera {
 projection: mat4x4<f32>,
 clock: f32,
};

struct Instance {
 transform: mat4x4<f32>,
 tint: vec4<f32>
};

@group(0) @binding(0) var<uniform> camera : Camera;
@group(0) @binding(1) var t_diffuse: texture_2d<f32>;
@group(0) @binding(2) var s_diffuse: sampler;
@group(0) @binding(3) var<storage, read> instances: array<Instance>;

struct VertexOutput {
 @builtin(position) position: vec4<f32>,
 @location(0) uv: vec2<f32>,
 @location(1) tint: vec3<f32>,{$1}
};

@vertex fn v({$0}, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {
 var out: VertexOutput;
 out.position = camera.projection * (instances[instanceIndex].transform * vec4<f32>(POSITION, 1.0));
 out.tint = instances[instanceIndex].tint.rgb;
 out.uv = TEXCOORD_0;{$2}
 return out;
}

@fragment fn f(in: VertexOutput) -> @location(0) vec4<f32> {
 let color = textureSample(t_diffuse, s_diffuse, in.uv);
 return vec4<f32>({$3} * in.tint, color.a);
}