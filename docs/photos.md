# 사진 기록

도면과 사진은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 실제 가게나 업체가 아닙니다.

파일은 `public/site/{장소}-{plan,during,after}.webp`이고, `-s`가 붙은 것은 목록에 쓰는 작은 파일(폭 720)입니다. 원본을 `{장소}/{plan,during,after}.png`로 두고 `node scripts/photos.mjs <원본 폴더>`를 실행하면 두 크기가 함께 만들어집니다. 이때 도면의 흰 종이와 검은 선은 홈페이지의 도면지와 먹색으로 바뀝니다. 색을 바꾸면 `scripts/photos.mjs`의 두 값도 함께 바꿉니다.

## 새로 만들 때

- 한 곳의 세 장은 한 대화에서 **완성, 공사 중, 도면** 순서로 만듭니다. 완성 사진을 먼저 만들고 뒤의 두 장은 "앞 사진을 고친 것"이라고 말해야 창과 기둥의 자리가 같아 밀어 볼 때 맞습니다.
- 두 장을 겹쳐 보고 창틀, 기둥, 카운터의 선이 어긋나면 다시 만듭니다.
- 도면에는 글자와 숫자가 없어야 합니다. 치수선은 빗금만 있고 숫자는 화면이 적습니다.
- 진짜 업체라면 실제 도면과, 같은 자리에서 찍은 공사 중·완성 사진을 쓰는 것이 가장 좋습니다. 도면이 없으면 공사 전 사진을 첫 장에 넣고 이름을 "공사 전"으로 바꿉니다.

## 첫 화면 정면 (`front`)

**완성**

> WIDE landscape 16:9 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. No people. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Straight-on frontal ELEVATION of a one-storey corner-block cafe shopfront filling the whole width, camera exactly perpendicular to the facade, no perspective convergence. Facade of long slim terracotta-red bricks laid in very precise courses. In the centre: a tall oak-framed glass door with a wide oak-framed picture window on each side; behind the glass a warm lit interior with a pale plaster counter, two pendant lamps, a few stools and shelves. A thin dark steel canopy line runs above the openings. A simple brick planter with a small olive tree at the far left, a slim oak bench under the right window. Pale grey stone paving in the lowest tenth, only brick wall and a narrow strip of pale sky at the top. The door and windows sit in the middle 60 percent of the width and are vertically centred.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Now show the same place in the MIDDLE of interior construction, still a real photograph: the brick cladding is only half laid (bare grey concrete block and mortar on the rest), window and door openings framed with raw timber studs and clear plastic film, steel canopy not mounted yet, simple aluminium scaffold trestle with planks in front of the right window, stacked red bricks on a pallet, buckets and sand bag at the left where the planter will be. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Redraw it as a hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines of uniform thin weight with slightly heavier outlines for walls, columns and window frames. Pure line work only, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo (furniture, lamps, counters, window mullions, brick joints, floor joints) is drawn as clean outlines at the same position. Add a few thin construction lines extending past the corners and two dimension lines with small diagonal ticks but WITHOUT any numbers, letters or text. This is a front elevation drawing.

## 카페 (`cafe`)

**완성**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. No people. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Interior of an 18-pyeong neighbourhood cafe seen from the entrance: on the right a long counter faced with slim terracotta-red bricks and a pale stone top with an espresso machine; a tall oak-framed window wall on the left with daylight; one square concrete column in the middle distance painted off-white; three small round oak tables with bentwood chairs, built-in oak bench along the window; two linen pendant lamps; pale micro-cement floor, off-white plaster walls and ceiling.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Now show the same place in the MIDDLE of interior construction, still a real photograph: counter carcass is raw plywood with only the first brick courses laid, bare gypsum board joints with white filler on the walls, open ceiling with cables and ducts, window wall protected by clear film, concrete floor dusty with a stepladder, work light, stacked bricks and timber lengths. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Redraw it as a hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines of uniform thin weight with slightly heavier outlines for walls, columns and window frames. Pure line work only, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo (furniture, lamps, counters, window mullions, brick joints, floor joints) is drawn as clean outlines at the same position. Add a few thin construction lines extending past the corners and two dimension lines with small diagonal ticks but WITHOUT any numbers, letters or text.

## 식당 (`restaurant`)

**완성**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. No people. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Interior of a 24-pyeong small Korean restaurant for noodles: an open kitchen with a long pale-wood counter and six stools across the back, white square tiles behind it, a dark steel hood; four simple wooden tables with plain chairs in front; a wide front window on the right side with daylight through a plain off-white fabric half curtain; two square columns clad in deep green tiles at left and right of the counter; grey terrazzo floor; paper globe lamps in a row.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Now show the same place in the MIDDLE of interior construction, still a real photograph: kitchen counter is a bare metal-stud and plywood frame, tiles behind it only half set, columns bare concrete with adhesive ridges, hood duct wrapped in foil, open ceiling with wires, floor bare screed with tile boxes, buckets, a levelling laser tripod and a stepladder. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Redraw it as a hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines of uniform thin weight with slightly heavier outlines for walls, columns and window frames. Pure line work only, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo (furniture, lamps, counters, window mullions, brick joints, floor joints) is drawn as clean outlines at the same position. Add a few thin construction lines extending past the corners and two dimension lines with small diagonal ticks but WITHOUT any numbers, letters or text.

## 미용실 (`salon`)

**완성**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. No people. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Interior of a 15-pyeong hair salon: three tall arch-free rectangular mirrors with thin steel frames along the left wall, each with a slim floating oak shelf and a cognac leather styling chair; at the back a pale plaster partition with a doorway to two white shampoo basins; one round structural column in the middle distance painted white; large window on the right with sheer curtain and daylight; warm light-grey vinyl tile floor, one tall green plant, soft linear ceiling light.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Now show the same place in the MIDDLE of interior construction, still a real photograph: back partition is only open metal studs with half the gypsum board, plumbing pipes for the basins stick out of the wall and floor, mirrors not mounted (marked chalk outlines), wires hanging from sockets, ceiling open with bare duct, concrete floor with cut gypsum, a saw table and a stepladder. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Redraw it as a hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines of uniform thin weight with slightly heavier outlines for walls, columns and window frames. Pure line work only, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo (furniture, lamps, counters, window mullions, brick joints, floor joints) is drawn as clean outlines at the same position. Add a few thin construction lines extending past the corners and two dimension lines with small diagonal ticks but WITHOUT any numbers, letters or text.

## 사무실 (`office`)

**완성**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. No people. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Interior of a 32-pyeong small office for a ten-person team: a glass-walled meeting room with thin black steel frames on the left, a long shared oak desk with task chairs and closed plain laptops in the centre, a row of four aluminium windows along the right wall with daylight and roller blinds, two square concrete columns left exposed between them, a low storage wall in muted blue-grey, grey carpet tile floor, white exposed ceiling with three linear lamps.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Now show the same place in the MIDDLE of interior construction, still a real photograph: meeting room is only the black steel frame without glass, floor is bare raised screed with half the carpet tiles laid, storage wall is bare plywood boxes, ceiling half painted white with cables hanging, windows covered with clear film, a scissor of stacked glass crates, paint buckets, a stepladder. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Redraw it as a hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines of uniform thin weight with slightly heavier outlines for walls, columns and window frames. Pure line work only, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo (furniture, lamps, counters, window mullions, brick joints, floor joints) is drawn as clean outlines at the same position. Add a few thin construction lines extending past the corners and two dimension lines with small diagonal ticks but WITHOUT any numbers, letters or text.

## 옷가게 (`boutique`)

**완성**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. No people. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Interior of a 12-pyeong clothing shop: thin brushed-steel hanging rails along the left wall with a small number of plain linen, wool and denim garments, a low plaster display plinth in the centre with folded knitwear and one pair of leather shoes, a tall fitting-room curtain in brick-red heavy fabric at the back right, a wide shop window on the right with daylight, one slim square column at the back left, warm-white limewash walls, light oak herringbone floor, small ceiling spotlights.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Now show the same place in the MIDDLE of interior construction, still a real photograph: walls have wet and dry patches of first plaster coat, plinth is a raw timber and plywood box, herringbone floor laid only in the back half with parquet bundles stacked, curtain track without curtain, wires hanging from the ceiling where the spotlights will be, plastic film on the shop window, a stepladder and plaster buckets. No garments or furniture yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same daylight direction. Redraw it as a hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines of uniform thin weight with slightly heavier outlines for walls, columns and window frames. Pure line work only, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo (furniture, lamps, counters, window mullions, brick joints, floor joints) is drawn as clean outlines at the same position. Add a few thin construction lines extending past the corners and two dimension lines with small diagonal ticks but WITHOUT any numbers, letters or text.

## 진행 순서 (`steps`)

**현장 재기**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. An empty small shop unit with bare concrete floor and a large front window. One adult Korean interior designer seen from behind in a plain dark jacket holds a small laser distance meter against the wall; a folded tape measure and a clipboard with blank paper lie on the floor. Natural correct hands.

**도면과 자재**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Top-down view of a large white worktable: an architectural floor plan drawn in fine ink lines with no text, a steel ruler, a pencil, and neatly arranged real material samples: terracotta brick slip, oak piece, pale stone, green tile, linen swatch, brushed steel. Two adult hands from the right edge place the brick sample onto the plan. Natural correct hands.

**견적과 계약**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Two adults seen from the side and behind, faces not visible, sit at a plain wooden table in a small studio by a window, looking together at a sheet of drawings with fine lines and no readable text; one points with a pencil. Mugs and material samples on the table. Natural correct hands.

**공사**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. Close view of an adult Korean craftsman's gloved hands and forearms laying a slim terracotta-red brick on a precise course with a trowel, a taut string line above the course, half-built brick counter in a small shop, daylight from the left. Face not in frame.

**확인하고 넘기기**

> Landscape 4:3 photo. Architecture-magazine photograph of a small independent shop in an ordinary Korean neighbourhood commercial building. Shot on a tripod with a shift lens: perfectly level, vertical lines exactly vertical, calm one-point perspective, deep focus, soft natural daylight, true neutral-warm colours, believable everyday materials and slight honest imperfections. Not a CGI render, no HDR glow, no lens flare. Absolutely no readable text, letters, numbers, logos, menus or signage anywhere. A finished small cafe in morning light; one adult seen from behind in plain work clothes checks a light switch beside an oak-framed door, a soft cloth in the other hand; clean pale floor, terracotta brick counter edge at the right. Natural correct hands.
