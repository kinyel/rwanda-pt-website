# Industry photos: AI image prompts

The homepage industry list shows a photo when a visitor points at an
industry. These prompts make the eight photos as one matching set.

## How to use

1. Paste the **style block** first, then one **scene**, as a single prompt.
2. Settings: **square 1:1**, at least **2048 × 2048**. If the tool has a
   "raw", "photo" or "realism" mode, turn it on (Midjourney: `--ar 1:1 --style raw`).
3. If the tool takes a negative prompt, paste the **negative prompt** too.
   If not, it is already folded into the style block.
4. Make 4 variations of each scene and keep the one that looks most like a real
   photograph. Reject any with warped vehicles, extra wheels, garbled text or
   odd hands.
5. Name the files `construction.jpg`, `food-and-beverage.jpg`,
   `emergency-services.jpg`, `logistics.jpg`, `fuel-distribution.jpg`,
   `transportation.jpg`, `passenger-transit.jpg`, `pharmaceutical.jpg`.

## Style block (paste before every scene)

```
Ultra-realistic documentary photograph, indistinguishable from a real
editorial photo taken in Rwanda, East Africa. Shot on a full-frame camera with
a 35mm prime lens at f/4, 1/500s, ISO 200, natural light only. True-to-life
colour with a gentle warm grade, deep natural shadows, fine film grain, crisp
focus on the subject, realistic textures: dust, mud splashes, scuffed paint,
worn tyres, real fabric. Setting unmistakably Rwanda: steep green terraced
hills, red laterite earth, eucalyptus and banana trees, clean tarmac roads,
vehicles driving on the right. Square 1:1 composition with the main subject
centred and fully in frame, generous space around it. One small touch of
safety orange in the scene (a hi-vis vest, a beacon or a stripe). No text,
no logos, no brand names, no readable number plates, no watermark. Not CGI,
not a render, not an illustration, no HDR, no oversaturation, no plastic skin.
```

## Scenes

**01 Construction**
```
A heavy yellow tipper truck and a tracked excavator working at a red-earth
construction site on a Kigali hillside, a half-built concrete-frame building
behind them, two workers in orange hi-vis vests and white helmets beside the
truck, fine dust hanging in low golden morning sun, the city's hills fading
into haze in the background.
```

**02 Food and beverage**
```
A white refrigerated delivery truck backed up to a loading bay in Kigali at
early morning, rear doors open with cold air visibly misting out, a worker in
an orange hi-vis vest wheeling a hand trolley stacked with crates of fresh
produce and bottled drinks, wet concrete floor, soft overcast light.
```

**03 Emergency services**
```
A white ambulance with plain orange and red side stripes and no lettering,
emergency lights glowing, driving fast along a winding Kigali hillside road at
dusk, slight motion blur on the wheels, light rain on the tarmac reflecting the
lights, city lights beginning to show on the hills behind.
```

**04 Logistics and supply chain**
```
Elevated three-quarter view of a container logistics yard outside Kigali at
sunrise: rows of articulated trucks carrying 40-foot shipping containers in
muted colours, a container handler lifting a box, neatly stacked containers,
green hills and morning mist beyond, long soft shadows.
```

**05 Fuel distribution and haulage**
```
A polished stainless-steel fuel tanker truck climbing a winding road through
vivid green terraced hills in Rwanda's Northern Province, morning mist in the
valleys, the tanker reflecting the sky, an orange hazard placard with no
lettering on the tank, red earth at the roadside.
```

**06 Transportation**
```
A small fleet of white pickups and box trucks moving through a large
roundabout on a wide, clean Kigali avenue at golden hour, modern glass office
towers and green hills in the background, palm trees on the central island,
gentle motion blur on the vehicles, everything else sharp.
```

**07 Passenger and transit**
```
A modern white and blue city bus pulled in at a covered Kigali bus stop,
passengers in everyday clothes boarding through the front door, a woman with a
child, a man in a suit with a backpack, clean pavement, green hills behind,
bright soft late-afternoon light.
```

**08 Pharmaceutical**
```
A white temperature-controlled van at the loading door of a clean, modern
pharmaceutical warehouse in Kigali, a worker in a white coat and orange hi-vis
vest lifting an insulated medical cool box into the van, a digital temperature
display glowing on the cargo wall, cool clinical light inside, warm daylight
outside.
```

## Negative prompt (tools that accept one)

```
text, words, letters, logo, brand name, watermark, signature, number plate,
licence plate characters, cartoon, illustration, 3d render, CGI, painting,
anime, oversaturated, HDR, glowing edges, plastic skin, waxy faces, deformed
hands, extra fingers, warped vehicles, extra wheels, melted metal, duplicated
people, blurry subject, low resolution, left-hand traffic, snow, desert,
European architecture
```

## Then

Send the eight files. They go into `src/assets/images/industries/` and are
listed in `industryPhotos` in `src/data/images.ts`; nothing else changes.
They are shown as decoration (empty alt text, since the row beside each one
names the industry), so they add nothing that search engines read.
