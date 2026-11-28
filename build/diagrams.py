# Draws the Learn-card diagrams into site/img, in the app colors. Labels are big and short so they read on a phone.
# Run: python3 build/diagrams.py
import math, os
OUT = os.path.join(os.path.dirname(__file__), "..", "site", "img")
INK, BLUE, RED, LB, GR, MU, WOOD = "#1F2328", "#005A9C", "#CE1126", "#E6EFF7", "#C9D0D7", "#5B6570", "#8B5A2B"
F = 'font-family="Arial, Helvetica, sans-serif"'

def svg(w, h, b, bg="#fff"): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="{bg}"/>{b}</svg>'
def t(x, y, s, size=26, fill=INK, anchor="middle", bold=False):
    return f'<text x="{x}" y="{y}" {F} font-size="{size}" fill="{fill}" text-anchor="{anchor}"{" font-weight=\"700\"" if bold else ""}>{s}</text>'
def L(x1, y1, x2, y2, c=INK, w=14, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"{d}/>'
def C(x, y, r, fill=INK, stroke="none", sw=0): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def P(d, fill="none", stroke=INK, sw=4, dash=""):
    x = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"{x}/>'
def R(x, y, w, h, fill, rx=0, stroke="none", sw=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def arrow(x1, y1, x2, y2, c=RED, w=5):
    a = math.atan2(y2 - y1, x2 - x1); h = 18
    return L(x1, y1, x2, y2, c, w) + f'<path d="M{x2},{y2} L{x2-h*math.cos(a-0.5):.1f},{y2-h*math.sin(a-0.5):.1f} L{x2-h*math.cos(a+0.5):.1f},{y2-h*math.sin(a+0.5):.1f} Z" fill="{c}"/>'

D = {}
ROPE = "#D8C9A3"   # natural rope
ROPE_EDGE = "#8A7A55"
def rope(d, w=12): return P(d, stroke=ROPE_EDGE, sw=w + 4) + P(d, stroke=ROPE, sw=w)
def pole_h(x1, x2, y, h=44): return R(x1, y - h / 2, x2 - x1, h, "#C8A66E", h / 2, WOOD, 3)
def person(x, y, s=1.0, col=MU):  # standing stick figure, feet at y
    return (C(x, y - 150 * s, 16 * s, GR, INK, 3) + L(x, y - 132 * s, x, y - 70 * s, col, 12 * s)
            + L(x, y - 70 * s, x - 18 * s, y, col, 10 * s) + L(x, y - 70 * s, x + 18 * s, y, col, 10 * s))

# Timber hitch: loop around a log, end twisted back around itself
b = R(170, 110, 380, 90, "#C8A66E", 45, WOOD, 3) + f'<ellipse cx="550" cy="155" rx="22" ry="45" fill="#B08A4A" stroke="{WOOD}" stroke-width="3"/>'
b += rope("M20,150 L300,150")
b += rope("M300,150 C330,150 330,100 315,100 C300,100 300,205 318,205")
b += rope("M318,205 C350,205 355,150 340,150")
for x in [262, 236, 210]: b += rope(f"M{x+22},158 C{x+10},176 {x-4},176 {x},142", 10)
b += arrow(120, 110, 40, 110, RED, 5) + t(110, 92, "Pull", 26, RED, bold=True)
b += t(236, 250, "Twisted back", 26, INK, bold=True) + L(236, 226, 236, 182, MU, 2)
b += t(430, 60, "Around the log", 26, BLUE, bold=True) + L(400, 70, 330, 102, MU, 2)
D["timber.svg"] = svg(600, 270, b)

# Clove hitch: two wraps with an X across the front
b = R(40, 120, 520, 56, "#B9BEC4", 28, MU, 3)
b += rope("M230,30 L262,120")
b += rope("M262,176 L250,240", 10) + rope("M262,120 C258,150 262,165 266,176")
b += rope("M266,176 L334,120")
b += rope("M334,120 C338,150 336,165 338,176")
b += rope("M338,176 L370,260")
b += t(470, 70, "X on the front", 26, BLUE, bold=True) + L(400, 80, 304, 146, MU, 2)
b += t(120, 260, "Two wraps", 26, INK, bold=True) + L(170, 238, 252, 186, MU, 2)
D["clove.svg"] = svg(600, 290, b)

# Square lashing: poles at a right angle, wraps passing over each pole on both sides of the crossing
b = R(270, 20, 60, 300, "#C8A66E", 30, WOOD, 3) + pole_h(80, 520, 170, 56)
for y in [118, 130]: b += rope(f"M262,{y} L338,{y}", 8)
for y in [210, 222]: b += rope(f"M262,{y} L338,{y}", 8)
for x in [244, 256]: b += rope(f"M{x},138 L{x},202", 8)
for x in [344, 356]: b += rope(f"M{x},138 L{x},202", 8)
b += t(470, 70, "Right angle", 28, RED, bold=True) + L(430, 82, 348, 140, MU, 2)
b += t(130, 300, "Wraps both ways", 26, INK, bold=True) + L(170, 276, 250, 206, MU, 2)
D["square.svg"] = svg(600, 330, b)

# Diagonal lashing: poles crossing at an angle, wraps across the crossing
b = f'<g transform="rotate(-28 300 170)">' + R(80, 142, 440, 56, "#C8A66E", 28, WOOD, 3) + '</g>'
b += f'<g transform="rotate(28 300 170)">' + R(80, 142, 440, 56, "#B79A62", 28, WOOD, 3) + '</g>'
for d in [-16, -2, 12]: b += rope(f"M{262+d},{120} L{338+d},{220}", 8)
for d in [-16, -2, 12]: b += rope(f"M{338+d},{120} L{262+d},{220}", 8)
b += t(130, 40, "Poles cross", 26, INK, bold=True) + t(130, 72, "at an angle", 26, INK, bold=True)
b += t(470, 300, "Timber hitch", 26, BLUE, bold=True) + t(470, 330, "starts it", 26, BLUE, bold=True)
D["diagonal.svg"] = svg(600, 345, b)

# Shear lashing: two poles side by side, spread into an A-frame
b = f'<g transform="rotate(-12 300 90)">' + R(276, 70, 40, 280, "#C8A66E", 20, WOOD, 3) + '</g>'
b += f'<g transform="rotate(12 300 90)">' + R(284, 70, 40, 280, "#B79A62", 20, WOOD, 3) + '</g>'
for y in [86, 100, 114, 128]: b += rope(f"M266,{y} L334,{y}", 8)
b += rope("M300,80 L300,136", 6)
b += L(40, 345, 560, 345, GR, 4)
b += t(470, 110, "Side by side", 26, INK, bold=True) + L(410, 110, 340, 108, MU, 2)
b += t(150, 290, "Spread into", 26, BLUE, bold=True) + t(150, 322, "an A-frame", 26, BLUE, bold=True)
D["shear.svg"] = svg(600, 360, b)

# Height: the stick method
b = L(20, 300, 580, 300, GR, 4)
b += R(500, 120, 22, 180, WOOD) + f'<path d="M511,30 L560,130 L462,130 Z M511,80 L570,200 L452,200 Z" fill="#7FA36B"/>'
b += person(80, 300) + L(80, 196, 128, 186, MU, 8) + L(130, 150, 130, 222, WOOD, 8)
b += P("M96,150 L511,30", stroke=MU, sw=2, dash="6 6") + P("M96,150 L511,300", stroke=MU, sw=2, dash="6 6")
b += person(330, 300, 0.8, BLUE)
b += L(330, 318, 511, 318, RED, 4) + L(330, 308, 330, 328, RED, 4) + L(511, 308, 511, 328, RED, 4)
b += t(420, 352, "This = height", 26, RED, bold=True)
b += t(140, 40, "Stick covers tree", 26, INK, bold=True)
b += t(330, 150, "Buddy", 26, BLUE, bold=True)
D["height.svg"] = svg(600, 370, b)

# Width: the compass method
b = R(0, 60, 600, 110, "#9CC3E6") + L(0, 60, 600, 60, BLUE, 3) + L(0, 170, 600, 170, BLUE, 3)
b += R(140, 10, 14, 44, WOOD) + C(147, 14, 22, "#7FA36B")
b += L(147, 270, 147, 50, INK, 3, "10 8") + L(387, 270, 157, 44, INK, 3, "10 8")
b += C(147, 270, 12, BLUE) + C(387, 270, 12, RED)
b += P("M147,230 A40,40 0 0 1 175,242", stroke=RED, sw=3) + t(212, 230, "45°", 26, RED, bold=True)
b += L(147, 300, 387, 300, RED, 4) + L(147, 290, 147, 310, RED, 4) + L(387, 290, 387, 310, RED, 4)
b += t(267, 336, "Walk = width", 26, RED, bold=True)
b += t(300, 40, "Landmark", 26, INK, "start", True)
b += t(100, 272, "Start", 24, BLUE, "end", True)
D["width.svg"] = svg(600, 350, b)

# Canoe parts: top view and side view
hull = "M40,140 Q300,40 560,140 Q300,240 40,140 Z"
b = P(hull, fill="#E6EFF7", stroke=BLUE, sw=6)
b += R(110, 122, 50, 36, GR, 6) + R(440, 122, 50, 36, GR, 6)
b += L(220, 98, 220, 182, WOOD, 8) + L(380, 98, 380, 182, WOOD, 8) + P("M300,90 Q285,140 300,190", stroke=WOOD, sw=12)
b += t(40, 36, "Bow", 28, INK, "start", True) + L(60, 44, 52, 128, MU, 2)
b += t(560, 36, "Stern", 28, INK, "end", True) + L(540, 44, 548, 128, MU, 2)
b += t(300, 34, "Yoke", 26, INK, bold=True) + L(300, 42, 300, 92, MU, 2)
b += t(220, 268, "Thwart", 26, INK, bold=True) + L(220, 244, 220, 182, MU, 2)
b += t(135, 268, "Seat", 26, INK, bold=True) + L(135, 244, 135, 160, MU, 2)
b += t(470, 268, "Gunwale", 26, BLUE, bold=True) + L(470, 244, 450, 190, MU, 2)
b += P("M40,330 Q60,410 300,412 Q540,410 560,330 Z", fill="#E6EFF7", stroke=BLUE, sw=6) + L(40, 330, 560, 330, BLUE, 6)
b += L(140, 414, 460, 414, INK, 8)
b += t(300, 372, "Hull", 28, INK, bold=True)
b += t(300, 462, "Keel", 28, INK, bold=True) + L(300, 440, 300, 418, MU, 2)
D["canoe.svg"] = svg(600, 480, b)

# Paddle parts
b = R(30, 92, 56, 26, WOOD, 10) + L(86, 105, 380, 105, WOOD, 16)
b += P("M380,105 Q410,78 460,74 L560,80 Q574,105 560,130 L460,136 Q410,132 380,105 Z", fill="#C8A66E", stroke=WOOD, sw=3)
b += t(58, 60, "Grip", 26, INK, bold=True) + L(58, 68, 58, 90, MU, 2)
b += t(230, 60, "Shaft", 26, INK, bold=True) + L(230, 68, 230, 96, MU, 2)
b += t(380, 180, "Throat", 26, INK, bold=True) + L(380, 158, 384, 114, MU, 2)
b += t(490, 50, "Blade", 26, INK, bold=True) + L(490, 58, 490, 76, MU, 2)
b += t(560, 180, "Tip", 26, INK, "end", True) + L(552, 158, 566, 112, MU, 2)
D["paddle.svg"] = svg(600, 200, b)

# Line rescue: tender braced on shore, rescuer swims out with the loop
b = f'<path d="M0,180 L170,180 L230,300 L0,300 Z" fill="#E9E1CC"/>' + R(170, 190, 430, 110, "#9CC3E6")
b += f'<path d="M170,190 L600,190" stroke="{BLUE}" stroke-width="3"/>'
# tender: low, leaning back
b += C(60, 104, 16, GR, INK, 3) + L(68, 120, 100, 162, MU, 12) + L(100, 162, 70, 180, MU, 10) + L(100, 162, 130, 180, MU, 10)
b += L(80, 136, 128, 132, MU, 8)
b += P("M128,132 Q300,150 420,196", stroke=ROPE_EDGE, sw=5)
# rescuer swimming, loop over shoulder
b += C(430, 200, 15, GR, INK, 3) + L(446, 204, 500, 210, MU, 12) + f'<ellipse cx="446" cy="204" rx="16" ry="12" fill="none" stroke="{RED}" stroke-width="4"/>'
b += C(552, 196, 15, GR, INK, 3) + L(552, 180, 552, 160, MU, 8)
b += t(60, 60, "Tender", 26, INK, bold=True) + t(14, 236, "Low, leaning", 24, INK, "start") + t(14, 264, "back", 24, INK, "start")
b += t(400, 140, "Loop over", 24, RED, bold=True) + t(400, 166, "the shoulder", 24, RED, bold=True)
b += t(552, 140, "Victim", 24, INK, bold=True)
D["linerescue.svg"] = svg(600, 300, b)

# Sprained ankle: figure-eight wrap, one loop around the ankle, one around the foot, crossing on top
b = P("M200,30 L200,200 Q200,240 260,250 L520,250 Q560,250 556,224 Q540,200 470,196 L320,186 Q300,170 296,30 Z", fill=GR, stroke=INK, sw=4)
b += f'<ellipse cx="248" cy="160" rx="62" ry="20" fill="none" stroke="{BLUE}" stroke-width="16"/>'
b += f'<ellipse cx="380" cy="222" rx="26" ry="40" fill="none" stroke="{BLUE}" stroke-width="16" transform="rotate(-10 380 222)"/>'
b += P("M300,170 L356,196", stroke="#3F7FB8", sw=16) + P("M300,200 L360,176", stroke="#3F7FB8", sw=16)
b += t(470, 90, "Figure eight", 28, BLUE, bold=True) + L(450, 100, 340, 182, MU, 2)
b += t(470, 300, "Check the toes", 26, RED, bold=True) + L(520, 278, 540, 236, MU, 2)
b += L(20, 270, 580, 270, GR, 3)
D["ankle.svg"] = svg(600, 320, b)

# Head: dressing held by a bandage, knot away from the wound
b = C(300, 160, 100, GR, INK, 4) + L(300, 260, 300, 310, INK, 30)
b += R(230, 82, 60, 44, "#fff", 6, INK, 3)
b += P("M202,118 Q300,92 398,118", stroke=BLUE, sw=26)
b += C(394, 124, 12, BLUE) + L(404, 128, 432, 150, BLUE, 8) + L(404, 128, 436, 120, BLUE, 8)
b += t(110, 50, "Dressing", 26, INK, bold=True) + L(150, 60, 236, 96, MU, 2)
b += t(500, 60, "Knot here", 26, RED, bold=True) + t(500, 92, "not on wound", 24, RED) + L(470, 100, 410, 122, MU, 2)
D["head.svg"] = svg(600, 320, b)

# Collarbone: arm sling plus a binder
b = C(300, 60, 40, GR, INK, 4) + R(200, 110, 200, 220, GR, 30, INK, 4)
b += L(226, 126, 214, 214, MU, 26) + L(214, 214, 350, 190, MU, 24) + C(356, 188, 14, MU)
b += P("M200,214 L366,186 L366,214 Q290,250 204,246 Z", fill=BLUE, stroke=BLUE, sw=4)
b += P("M366,192 L322,96 Q300,84 270,96 L206,214", stroke=BLUE, sw=12)
b += R(194, 150, 212, 22, "#3F7FB8", 6)
b += t(500, 250, "Arm sling", 28, BLUE, bold=True) + L(450, 246, 368, 220, MU, 2)
b += t(500, 120, "Binder", 28, BLUE, bold=True) + L(460, 128, 408, 158, MU, 2)
D["sling.svg"] = svg(600, 340, b)

# Smoke-filled room: stay low, clothes drag headfirst
b = R(0, 0, 600, 110, "#D3D7DC") + t(300, 64, "Smoke rises", 28, MU, bold=True)
b += L(0, 270, 600, 270, GR, 4)
b += C(150, 236, 16, GR, INK, 3) + L(166, 244, 330, 252, MU, 18) + L(330, 252, 420, 258, MU, 14)
b += C(110, 168, 16, GR, INK, 3) + L(116, 184, 60, 236, MU, 12) + L(60, 236, 40, 268, MU, 10) + L(60, 236, 90, 268, MU, 10)
b += L(104, 196, 148, 222, MU, 8)
b += arrow(110, 140, 30, 140, RED, 5)
b += t(400, 180, "Stay low", 28, RED, bold=True)
b += t(220, 314, "Grab clothes at shoulders", 24, INK, bold=True)
D["drag.svg"] = svg(600, 330, b)

# CPR: shoulders over the chest, arms straight
b = L(20, 252, 580, 252, GR, 4)
b += C(70, 222, 22, GR, INK, 4) + L(98, 230, 400, 230, INK, 24) + L(400, 230, 520, 236, INK, 18)
b += C(222, 56, 22, GR, INK, 4) + L(228, 82, 305, 168, MU, 18) + L(305, 168, 332, 240, MU, 16) + L(332, 240, 400, 244, MU, 14)
b += L(222, 92, 210, 210, MU, 12) + R(188, 206, 44, 14, RED, 6)
b += arrow(110, 140, 182, 200) + t(110, 96, "Center of", 26, RED, bold=True) + t(110, 126, "the chest", 26, RED, bold=True)
b += t(460, 90, "Arms straight", 26) + t(460, 126, "Hard and fast", 26, RED, bold=True)
D["cpr.svg"] = svg(600, 270, b)


# Unlabeled copies for recognition questions
import re as _re
for k in ["shear.svg", "diagonal.svg"]:
    D[k.replace(".svg", "-q.svg")] = _re.sub(r"<text[^>]*>[^<]*</text>|<line[^>]*stroke=\"#5B6570\" stroke-width=\"2\"[^>]*/>", "", D[k])

for k, v in D.items():
    with open(os.path.join(OUT, k), "w") as f: f.write(v)
print(len(D), "diagrams")
