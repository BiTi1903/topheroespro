"""Create a portable static GLB for each pose, retaining the original portrait UVs."""

import json
from pathlib import Path
import struct
import subprocess
import numpy as np


def u32(n):
    return struct.pack("<I", n)


def write_model(index, name, slug):
    model = {
        "asset": {"version": "2.0", "generator": "Elder Tree"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0, "name": name}],
        "extensionsUsed": ["KHR_materials_unlit"],
        "meshes": [{"name": name, "primitives": []}],
        "materials": [],
        "textures": [],
        "images": [],
        "accessors": [],
        "bufferViews": [],
    }
    blob = bytearray()

    def view(data):
        offset = len(blob)
        blob.extend(data)
        blob.extend(bytes(-len(blob) % 4))
        model["bufferViews"].append(
            {"buffer": 0, "byteOffset": offset, "byteLength": len(data)}
        )
        return len(model["bufferViews"]) - 1

    def accessor(data, kind, component=5126, **opts):
        entry = {
            "bufferView": view(data.tobytes()),
            "componentType": component,
            "count": len(data),
            "type": kind,
        }
        entry.update(opts)
        model["accessors"].append(entry)
        return len(model["accessors"]) - 1

    for src in sorted(Path(".").glob(f"{index}_*.raw")):
        vertices = np.fromfile(src, dtype="<f4").reshape(-1, 3, 6)
        a, b, c = vertices[:, 0, :3], vertices[:, 1, :3], vertices[:, 2, :3]
        valid = np.linalg.norm(np.cross(a - b, a - c), axis=1) > 1e-10
        vertices, indices = np.unique(
            vertices[valid].reshape(-1, 6), axis=0, return_inverse=True
        )
        assert np.all(np.isfinite(vertices))
        indices = indices.ravel()
        pos = vertices[:, :3]
        attrs = {
            "POSITION": accessor(
                pos, "VEC3", min=pos.min(axis=0).tolist(), max=pos.max(axis=0).tolist()
            )
        }
        pbr = {"metallicFactor": 0, "roughnessFactor": 0.8}
        if src.stem.endswith("_-1"):
            # Vertex colors in glTF are linear even with an unlit material.
            rgb = np.clip(vertices[:, 3:] / 255, 0, 1)
        else:
            texture = subprocess.check_output(
                [
                    "ffmpeg",
                    "-nostdin",
                    "-v",
                    "error",
                    "-f",
                    "rawvideo",
                    "-s",
                    "512x512",
                    "-pix_fmt",
                    "rgba",
                    "-i",
                    str(src.with_suffix(".rgba")),
                    "-frames:v",
                    "1",
                    "-c:v",
                    "png",
                    "-f",
                    "image2pipe",
                    "-",
                ]
            )
            model["textures"].append({"source": len(model["images"])})
            pbr["baseColorTexture"] = {"index": len(model["images"])}
            model["images"].append(
                {"bufferView": view(texture), "mimeType": "image/png"}
            )
            attrs["TEXCOORD_0"] = accessor((vertices[:, 3:5] + 0.5) / 512, "VEC2")
            rgb = np.repeat(np.clip(vertices[:, 5:6], 0, 1), 3, axis=1)
        linear = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
        attrs["COLOR_0"] = accessor(linear.astype("<f4"), "VEC3")
        primitive = {
            "attributes": attrs,
            "indices": accessor(indices.astype("<u4"), "SCALAR", 5125),
            "material": len(model["materials"]),
        }
        model["meshes"][0]["primitives"].append(primitive)
        model["materials"].append(
            {
                "doubleSided": True,
                "pbrMetallicRoughness": pbr,
                "extensions": {"KHR_materials_unlit": {}},
            }
        )
    assert len(model["materials"]) >= 2
    model["buffers"] = [{"byteLength": len(blob)}]
    description = json.dumps(model, separators=(",", ":")).encode()
    description += b" " * (-len(description) % 4)
    chunks = (
        u32(len(description)) + b"JSON" + description + u32(len(blob)) + b"BIN\0" + blob
    )
    Path(slug + ".glb").write_bytes(b"glTF" + u32(2) + u32(12 + len(chunks)) + chunks)


for i, (label, key) in enumerate(
    [
        ("Thẩm Phán", "tham-phan"),
        ("Pháp Sư Lửa", "phap-su-lua"),
        ("Nhà Chiêm Tinh", "chiem-tinh"),
    ]
):
    write_model(i, label, key)
