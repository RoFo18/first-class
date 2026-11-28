// La Jolla region: the native plant walk and local extreme weather.
// Every plant here is native to coastal San Diego and was checked against recent research-grade
// iNaturalist records within a few hundred meters of the Cove and Coast Walk Trail (see docs/sources.md).
const W = (path, file) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/${file}/960px-${file}`;

export const REGION = {
  id: "la-jolla",
  name: "La Jolla",
  learn: {
    plants: [
      { h: "Get your ten on one walk", p: [
        "Start where Coast Walk Trail leaves the street called Coast Walk, off Torrey Pines Road.",
        "Walk the trail along the bluff toward the Cove. Most of the shrubs below are right along it.",
        "Come out at Scripps Park above the Cove for the Torrey pines, goldenbush and, in spring, poppies.",
        "Go at low tide and look down on the rocks below the Cove for surfgrass.",
        "Photograph each one as you go. Twelve to pick from, and you need ten.",
      ] },
      { h: "Lemonadeberry", img: { src: W("2/27", "Lemonadeberry2.jpg"), credit: "Photo: Oabjf34Q, CC BY-SA 3.0, via Wikimedia Commons" }, p: [
        "Look for: a big shrub with stiff, leathery, oval leaves and sticky reddish berries.",
        "Where: all along Coast Walk Trail. The most common shrub on the walk.",
      ] },
      { h: "California encelia", img: { src: W("d/d2", "Encelia_californica_178840166.jpg"), credit: "Photo: Millie Basden, CC BY 4.0, via Wikimedia Commons" }, p: [
        "Look for: a rounded bush with yellow daisy flowers that have a dark brown center.",
        "Where: the sunny bluff edges of Coast Walk Trail.",
      ] },
      { h: "Coastal goldenbush", img: { src: W("f/f7", "Menzies_goldenbush%2C_Isocoma_menziesii_%2850146774447%29.jpg"), credit: "Photo: Peter D. Tillman, CC BY-SA 2.0, via Wikimedia Commons" }, p: [
        "Look for: a low, sprawling shrub with tight clusters of small yellow flower heads and no petals.",
        "Where: Coast Walk Trail and the bluff edge at Scripps Park.",
      ] },
      { h: "Black sage", img: { src: W("8/8b", "Salvia_mellifera_2a.jpg"), credit: "Photo: Consultaplantas, CC BY-SA 4.0, via Wikimedia Commons" }, p: [
        "Look for: a shrub with dark green, wrinkled leaves that smell strong when you brush them, and stacked balls of small pale flowers.",
        "Where: Coast Walk Trail.",
      ] },
      { h: "Toyon", img: { src: W("0/02", "Heteromeles_arbutifolia_03.jpg"), credit: "Photo: Miguel Vieira, CC BY 2.0, via Wikimedia Commons" }, p: [
        "Look for: a big shrub with toothed, leathery leaves and bunches of bright red berries in winter.",
        "Where: Coast Walk Trail.",
      ] },
      { h: "California buckwheat", img: { src: W("9/93", "Eriogonum_fasciculatum_kz14.jpg"), credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, via Wikimedia Commons" }, p: [
        "Look for: a low shrub with tiny needle-like leaves and round puffs of white flowers that dry rusty brown.",
        "Where: Coast Walk Trail.",
      ] },
      { h: "Bladderpod", img: { src: W("e/e7", "Isomeris_arborea_3.jpg"), credit: "Photo: Stan Shebs, CC BY-SA 3.0, via Wikimedia Commons" }, p: [
        "Look for: a rounded shrub with yellow flowers and puffy, balloon-like green pods.",
        "Where: Coast Walk Trail.",
      ] },
      { h: "California sagebrush", img: { src: W("0/0e", "Artemisia_californica_kz01.jpg"), credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, via Wikimedia Commons" }, p: [
        "Look for: a soft, gray-green shrub with thread-thin leaves that smell like sage.",
        "Where: Coast Walk Trail.",
      ] },
      { h: "California poppy", img: { src: W("e/e9", "Eschscholzia_californica_A74193120240831.jpg"), credit: "Photo: Rjcastillo, CC BY 4.0, via Wikimedia Commons" }, p: [
        "Look for: bright orange, cup-shaped flowers over lacy blue-green leaves.",
        "Where: the bluff edge at Scripps Park and along the trail, mostly in spring.",
      ] },
      { h: "Torrey pine", img: { src: W("f/f6", "A_Torrey_Pine_Tree_%28Pinus_torreyana%29_at_Torrey_Pines_State_Natural_Reserve_Extension.jpg"), credit: "Photo: Stch2022, CC0, via Wikimedia Commons" }, p: [
        "Look for: a pine with long needles in bunches of five and big, heavy cones.",
        "Where: Scripps Park. Those were planted, but this pine is native to this stretch of coast, so it counts.",
      ] },
      { h: "Fingertips", img: { src: W("8/8d", "Dudleya_edulis_2.jpg"), credit: "Photo: Stan Shebs, CC BY-SA 3.0, via Wikimedia Commons" }, p: [
        "Look for: a small succulent with pale green, finger-shaped leaves growing out of rock.",
        "Where: rock faces along the bluff.",
      ] },
      { h: "Surfgrass", img: { src: W("d/d3", "Phyllospadix_torreyi.jpg"), credit: "Photo: emcaselli, CC0, via Wikimedia Commons" }, p: [
        "Look for: long, bright green, grass-like strands draped over rocks at low tide. It's a flowering plant, not seaweed.",
        "Where: the rocks below the Cove at low tide. Look, photograph, don't step on it.",
      ] },
      { h: "These don't count", p: [
        "Ice plant, the thick-leaved mat on the bluffs. It was brought in.",
        "The purple sea lavender all over the bluff, the yellow clover-leaf flowers, the nasturtiums, the palms and the aloes. All brought in too.",
      ] },
    ],
    extreme: [
      { h: "Here in San Diego", p: [
        "Santa Ana winds: hot, dry, gusty wind from the desert, mostly fall into winter. The danger is wildfire. Expect Red Flag Warnings and fire bans.",
        "Heat waves: hit inland and desert trips hardest.",
        "Winter storms: heavy rain, flash floods in canyons and washes, and soaked bluffs that can collapse.",
      ] },
    ],
  },
  bank: [
    { r: "plants", t: "mc", q: "Which native plant is this?",
      img: { src: W("4/47", "Encelia_californica_176625751.jpg"), credit: "Photo: George Williams, CC BY 4.0, via Wikimedia Commons" },
      a: "California encelia", w: ["Coastal goldenbush", "Bladderpod", "California poppy"] },
    { r: "plants", t: "mc", q: "Which native plant is this one?",
      img: { src: W("1/19", "Heteromeles_shrub_at_rest_stop.jpg"), credit: "Photo: SnowyZeko, CC BY-SA 4.0, via Wikimedia Commons" },
      a: "Toyon", w: ["Lemonadeberry", "Black sage", "California buckwheat"] },
    { r: "plants", t: "mc", q: "You find this on the rocks below the Cove at low tide. What is it?",
      img: { src: W("5/52", "Tectura_palacea_3.jpg"), credit: "Photo: Jerry Kirkhart, CC BY 2.0, via Wikimedia Commons" },
      a: "Surfgrass", w: ["California sagebrush", "Fingertips", "Coastal goldenbush"] },
    { r: "plants", t: "mc", q: "Name this native shrub.",
      img: { src: W("e/ea", "Coast_goldenbush_bees.jpg"), credit: "Photo: J.T. Storey, CC BY-SA 3.0, via Wikimedia Commons" },
      a: "Coastal goldenbush", w: ["California encelia", "California poppy", "Bladderpod"] },
    { r: "plants", t: "mc", q: "Name this one.",
      img: { src: W("8/81", "Peritoma_arborea_8240.JPG"), credit: "Photo: Walter Siegmund, CC BY-SA 4.0, via Wikimedia Commons" },
      a: "Bladderpod", w: ["Toyon", "Lemonadeberry", "Black sage"] },
    { r: "plants", t: "mc", q: "Which native shrub has these leaves?",
      img: { src: W("f/fc", "Artemisia_californica_kz07.jpg"), credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, via Wikimedia Commons" },
      a: "California sagebrush", w: ["California buckwheat", "Black sage", "Fingertips"] },
    { r: "plants", t: "mc", q: "All four are common near the Cove. Which one does NOT count as native?",
      a: "Ice plant", w: ["Lemonadeberry", "Toyon", "Coastal goldenbush"] },
    { r: "plants", t: "mc", q: "Purple sea lavender covers part of the bluff. Does it count?",
      a: "No. It was brought in",
      w: ["Yes. It grows wild there now", "Yes, but only while it's blooming", "Yes, and it counts as two kinds"] },
    { r: "extreme", t: "mc", q: "Santa Ana winds are blowing and there's a Red Flag Warning for your campout. Biggest danger?",
      a: "Wildfire", w: ["Snowstorm", "Hail", "Fog"] },
    { r: "extreme", t: "mc", q: "After a week of winter rain, what's the danger along the coastal bluffs?",
      a: "The soaked edge can collapse",
      w: ["The rock gets too hot to touch", "The trail turns into slick ice", "The wind stops blowing completely"] },
  ],
};
