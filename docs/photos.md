# 사진 기록

도면과 사진은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 실제 가게나 업체가 아닙니다.

파일은 `public/site/{장소}-{plan,during,after,detail}.webp`이고, `-s`가 붙은 것은 목록에 쓰는 작은 파일(폭 720)입니다. 원본을 `{장소}/{plan,during,after}.png`로 두고 `node scripts/photos.mjs <원본 폴더>`를 실행하면 두 크기가 함께 만들어집니다. 이때 도면의 흰 종이와 검은 선은 홈페이지의 도면지와 먹색으로 바뀝니다. 색을 바꾸면 `scripts/photos.mjs`의 두 값도 함께 바꿉니다.

## 새로 만들 때

- 한 곳의 세 장은 한 대화에서 **완성, 공사 중, 도면, 가까이** 순서로 만듭니다. 완성 사진을 먼저 만들고 뒤의 두 장은 "앞 사진을 고친 것"이라고 말해야 창과 기둥의 자리가 같아 밀어 볼 때 맞습니다.
- 두 장을 겹쳐 보고 창틀, 기둥, 카운터의 선이 어긋나면 다시 만듭니다.
- 빛은 모두 해 질 무렵의 낮은 빛입니다. 물건은 적게 두고, 색은 회벽, 월넛, 트래버틴, 린넨, 검은 철로 맞춥니다.
- 도면에는 글자와 숫자가 없어야 합니다.
- 진짜 업체라면 실제 도면과, 같은 자리에서 찍은 공사 중·완성 사진을 쓰는 것이 가장 좋습니다. 도면이 없으면 공사 전 사진을 첫 장에 넣고 이름을 "공사 전"으로 바꿉니다.

## 첫 화면 정면 (`front`)

**완성**

> WIDE landscape 16:9 photo at DUSK. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. No people. Absolutely no readable text, letters, numbers, logos, menus or signage. Straight-on frontal ELEVATION of a small ground-floor shop, camera exactly perpendicular to the facade, no perspective convergence, facade fills the whole width. Smooth warm-grey limewashed plaster facade, completely plain and dark in the upper 40 percent of the picture (calm empty wall, no sky). In the lower 60 percent: exactly in the centre a tall dark walnut door with a long vertical glass pane, to its right a very wide deep-set window, to its left a narrower deep-set window; warm soft interior light glows from inside onto a travertine sill, showing a plaster counter, a linen pendant lamp and two dark stools. A slim leafless multi-stem tree stands in a low travertine planter at the far left and casts a soft shadow on the wall. Dark wet stone paving in the lowest tenth with a faint reflection of the light.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same low light and same muted film look. Now show the same place in the MIDDLE of interior construction, still a beautiful editorial photograph: the plaster facade is raw concrete with half-applied first plaster coat and trowel marks, door and window openings are framed with raw timber and covered by translucent plastic film glowing softly from a single work lamp inside, a simple scaffold trestle with planks stands in front of the right window, plaster buckets and a sand bag at the left where the planter will be. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Redraw it as a very fine hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines, extremely thin and uniform, slightly heavier only for walls, columns and window frames. Pure line work, lots of empty white, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo is drawn as clean minimal outlines at the same position. A few thin construction lines extend past the corners. No numbers, letters or text. This is a front elevation drawing; the upper wall stays almost empty white with only a few thin lines.

## 카페 (`cafe`)

**완성**

> Landscape 4:3 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. No people. Absolutely no readable text, letters, numbers, logos, menus or signage. Interior of an 18-pyeong cafe: one long monolithic counter in pale travertine on the right with a dark espresso machine at its far end; a deep window seat in dark walnut along the tall window on the left where low sun enters and draws long light bars across the micro-cement floor; one square plaster column in the middle distance; two small round dark walnut tables with simple chairs; one large linen pendant.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same low light and same muted film look. Now show the same place in the MIDDLE of interior construction, still a beautiful editorial photograph: counter is a raw plywood carcass, column and walls show wet and dry plaster patches, open ceiling with cables, window covered by translucent film, dusty concrete floor with one stepladder and a work lamp. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Redraw it as a very fine hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines, extremely thin and uniform, slightly heavier only for walls, columns and window frames. Pure line work, lots of empty white, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo is drawn as clean minimal outlines at the same position. A few thin construction lines extend past the corners. No numbers, letters or text.

**가까이**

> New PORTRAIT 3:4 photo of the SAME place as the finished photo, same materials, same light, same film look: close view of the travertine counter edge meeting the plaster wall, one ceramic cup and a folded linen cloth on it, long shadow of the window mullion. No people, no readable text.

## 식당 (`restaurant`)

**완성**

> Landscape 4:3 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. No people. Absolutely no readable text, letters, numbers, logos, menus or signage. Interior of a 24-pyeong small restaurant with an open kitchen: a long dark walnut counter with six low-back stools across the back under a quiet blackened-steel hood, limewash wall behind; in front three simple walnut tables with chairs; two square columns clad in deep olive-green handmade tiles left and right of the counter; a row of small dim paper lamps; wide window on the right side with sheer linen and the last daylight.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same low light and same muted film look. Now show the same place in the MIDDLE of interior construction, still a beautiful editorial photograph: kitchen counter is a bare metal-stud and plywood frame, green tiles only half set on the columns with adhesive ridges visible, hood wrapped in film, bare screed floor with tile boxes and a levelling tripod. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Redraw it as a very fine hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines, extremely thin and uniform, slightly heavier only for walls, columns and window frames. Pure line work, lots of empty white, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo is drawn as clean minimal outlines at the same position. A few thin construction lines extend past the corners. No numbers, letters or text.

**가까이**

> New PORTRAIT 3:4 photo of the SAME place as the finished photo, same materials, same light, same film look: close view of the olive-green handmade tiles wrapping a column corner beside the walnut counter, one dark stoneware bowl on the counter, soft lamp light. No people, no readable text.

## 미용실 (`salon`)

**완성**

> Landscape 4:3 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. No people. Absolutely no readable text, letters, numbers, logos, menus or signage. Interior of a 15-pyeong hair salon: three tall frameless mirrors leaning light along a limewash wall on the left, each with a slim travertine shelf and a dark brown leather chair; at the back a plaster partition with an arch-free doorway to dim shampoo basins; one round plaster column in the middle distance; sheer linen curtain along the right window glowing with low sun, long shadows on the pale grey floor; one branch in a tall vase.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same low light and same muted film look. Now show the same place in the MIDDLE of interior construction, still a beautiful editorial photograph: back partition is only open metal studs with half the gypsum board, water pipes stick out where the basins will be, mirrors not mounted, wires hanging, bare concrete floor with a sheet of gypsum board and a stepladder. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Redraw it as a very fine hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines, extremely thin and uniform, slightly heavier only for walls, columns and window frames. Pure line work, lots of empty white, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo is drawn as clean minimal outlines at the same position. A few thin construction lines extend past the corners. No numbers, letters or text.

**가까이**

> New PORTRAIT 3:4 photo of the SAME place as the finished photo, same materials, same light, same film look: close view of the travertine shelf below the mirror with a wooden comb, a small ceramic dish and one branch, its reflection in the mirror, no camera visible in the reflection. No people, no readable text.

## 사무실 (`office`)

**완성**

> Landscape 4:3 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. No people. Absolutely no readable text, letters, numbers, logos, menus or signage. Interior of a 32-pyeong small office: one very long dark walnut table with ten simple dark chairs in the centre, a glass-walled meeting room with thin blackened-steel frames on the left, a row of tall windows on the right with half-lowered linen blinds and low sun drawing long light bars across a warm grey carpet, two raw square concrete columns between the windows, a quiet plaster wall at the end.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same low light and same muted film look. Now show the same place in the MIDDLE of interior construction, still a beautiful editorial photograph: meeting room is only the steel frame without glass, floor is bare screed with half the carpet tiles laid, end wall is half plastered, windows covered with film, stacked glass panes, a stepladder and paint buckets. The furniture is not there yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Redraw it as a very fine hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines, extremely thin and uniform, slightly heavier only for walls, columns and window frames. Pure line work, lots of empty white, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo is drawn as clean minimal outlines at the same position. A few thin construction lines extend past the corners. No numbers, letters or text.

**가까이**

> New PORTRAIT 3:4 photo of the SAME place as the finished photo, same materials, same light, same film look: close view of the end of the long walnut table with one closed notebook and a pencil, blurred steel-framed glass wall behind, bar of low sun across the wood. No people, no readable text.

## 옷가게 (`boutique`)

**완성**

> Landscape 4:3 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. No people. Absolutely no readable text, letters, numbers, logos, menus or signage. Interior of a 12-pyeong clothing shop: one thin blackened-steel rail along the left limewash wall with only a few garments in undyed linen, charcoal wool and oatmeal knit, one low monolithic travertine plinth in the centre with a single folded knit and a pair of dark leather shoes, a heavy dark-umber fitting-room curtain at the back right, a wide shop window on the right with dusk light, one slim square column at the back left, dark herringbone oak floor.

**공사 중**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Same low light and same muted film look. Now show the same place in the MIDDLE of interior construction, still a beautiful editorial photograph: walls have wet and dry plaster patches, plinth is a raw plywood box, herringbone floor laid only in the back half with stacked parquet bundles, wires hanging from the ceiling, film on the shop window, a stepladder and buckets. No garments or furniture yet. No people, no readable text.

**도면**

> Edit of the finished photo of this same place. EXACT same camera position, lens, framing and perspective so that both images line up perfectly when overlaid: every window, door, column, wall edge, ceiling line and floor line stays at the same pixel position and the same size. Redraw it as a very fine hand-inked architectural line drawing on pure white paper (#FFFFFF): crisp black technical-pen lines, extremely thin and uniform, slightly heavier only for walls, columns and window frames. Pure line work, lots of empty white, no grey fill, no shading, no wash, no colour, no paper texture. Every object of the finished photo is drawn as clean minimal outlines at the same position. A few thin construction lines extend past the corners. No numbers, letters or text.

**가까이**

> New PORTRAIT 3:4 photo of the SAME place as the finished photo, same materials, same light, same film look: close view of an undyed linen shirt and a charcoal wool coat on the thin steel rail against the limewash wall, soft raking light. No people, no readable text.

## 진행 순서 (`steps`)

**현장 재기**

> PORTRAIT 3:4 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. Absolutely no readable text, letters, numbers, logos, menus or signage. An empty small shop unit with bare concrete floor and a large window. One adult seen from behind in a plain charcoal jacket holds a small laser distance meter against the wall. Natural correct hand.

**도면과 자재**

> PORTRAIT 3:4 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. Absolutely no readable text, letters, numbers, logos, menus or signage. Top-down view of a large pale worktable in low side light: a very fine architectural floor plan drawing with no text, a steel ruler, a pencil and small samples of travertine, dark walnut, linen and plaster. One adult hand from the right edge places the travertine sample on the plan. Natural correct hand.

**견적과 계약**

> PORTRAIT 3:4 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. Absolutely no readable text, letters, numbers, logos, menus or signage. Two adults seen from behind, faces not visible, in plain dark and oatmeal clothes, sit at a dark walnut table by a window looking at a drawing sheet with fine lines and no text.

**공사**

> PORTRAIT 3:4 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. Absolutely no readable text, letters, numbers, logos, menus or signage. Close view of an adult craftsman's hands and forearm smoothing warm-grey lime plaster on a wall with a steel trowel, raking light showing the texture. Face not in frame. Natural correct hands.

**확인하고 넘기기**

> PORTRAIT 3:4 photo. Editorial architecture photography for a quiet, high-end space design monograph. Medium-format film look, tripod and shift lens: perfectly level, exactly vertical verticals, calm one-point composition with generous negative space. HALF LIGHT: low sun late in the afternoon or dusk, long soft raking shadows, dim ambient, gentle contrast, muted restrained palette of warm grey limewash plaster, dark walnut, travertine, linen and blackened steel. Tactile real materials with subtle imperfections, very few carefully placed objects. A small independent shop in an ordinary Korean neighbourhood building, believable size. Real photograph, not a CGI render, no HDR, no lens flare, no saturated colours. Absolutely no readable text, letters, numbers, logos, menus or signage. Dusk in a finished small shop: one adult seen from behind in plain dark clothes switches on the first linen pendant lamp beside a dark walnut door, the plaster wall begins to glow. Natural correct hand.
