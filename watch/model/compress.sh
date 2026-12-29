#!/bin/sh
# Compresses the Blender export. Normals keep 16 bits, because polished steel shows every error.
set -e
cd "$(dirname "$0")/.."
npx --yes @gltf-transform/cli@4 weld "$1/watch.glb" "$1/welded.glb"
npx --yes @gltf-transform/cli@4 meshopt "$1/welded.glb" assets/watch.glb --level high --quantize-position 16 --quantize-normal 16
cp "$1/gears.json" src/gears.json
# The phone copy: about half of the triangles, and less precise normals.
npx --yes @gltf-transform/cli@4 simplify "$1/welded.glb" "$1/light.glb" --ratio 0.35 --error 0.0004
npx --yes @gltf-transform/cli@4 meshopt "$1/light.glb" assets/watch-phone.glb --level high --quantize-position 14 --quantize-normal 12
