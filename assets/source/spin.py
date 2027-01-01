import bpy, sys, math
from mathutils import Vector
a, b, n, size = [int(x) for x in sys.argv[sys.argv.index("--") + 1:][:4]]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath="out/bao/lod0.glb")
root = bpy.data.objects.new("spin", None); bpy.context.scene.collection.objects.link(root)
for o in list(bpy.context.scene.objects):
    if o.parent is None and o is not root: o.parent = root
mins = [min((o.matrix_world @ Vector(c))[i] for o in bpy.context.scene.objects if o.type == "MESH" for c in o.bound_box) for i in range(3)]
maxs = [max((o.matrix_world @ Vector(c))[i] for o in bpy.context.scene.objects if o.type == "MESH" for c in o.bound_box) for i in range(3)]
mid = Vector([(x + y) / 2 for x, y in zip(mins, maxs)]); r = max(y - x for x, y in zip(mins, maxs))
for o in bpy.context.scene.objects:
    if o.type == "MESH":
        for p in o.data.polygons: p.use_smooth = True
        for m in o.data.materials:
            if m and m.use_nodes:
                for nd in m.node_tree.nodes:
                    if nd.type == "BSDF_PRINCIPLED": nd.inputs["Roughness"].default_value = 0.55
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); bpy.context.scene.collection.objects.link(cam); cam.data.lens = 70
cam.location = mid + Vector((0, -r * 2.55, r * 1.05)); cam.rotation_euler = (mid - cam.location).to_track_quat("-Z", "Y").to_euler()
def light(loc, power, size_, col):
    l = bpy.data.objects.new("l", bpy.data.lights.new("l", "AREA")); l.data.energy = power * r * r; l.data.size = size_ * r; l.data.color = col
    l.location = mid + Vector(loc) * r; l.rotation_euler = (mid - l.location).to_track_quat("-Z", "Y").to_euler(); bpy.context.scene.collection.objects.link(l)
light((-1.3, -1.6, 1.9), 60, 1.2, (1, .93, .84)); light((1.9, 0.9, 1.1), 90, .8, (1, .62, .28)); light((0, -2, -.2), 9, 2, (.8, .86, 1))
s = bpy.context.scene; s.camera = cam; w = bpy.data.worlds.new("w"); s.world = w; w.color = (.05, .045, .04)
s.render.engine = "CYCLES"; s.cycles.device = "CPU"; s.cycles.samples = 24; s.cycles.use_denoising = True; s.render.threads_mode = "FIXED"; s.render.threads = 3
s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = size; s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGBA"
for i in range(a, b):
    root.rotation_euler = (0, 0, math.pi * i / n); s.render.filepath = f"//f/{i:03d}.png" if bpy.data.filepath else f"{__import__('os').getcwd()}/f/{i:03d}.png"; bpy.ops.render.render(write_still=True)
