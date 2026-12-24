// BazaarAI — catalog detail view

const PRODUCTS = {
  carpet: {
    name: "Khal Mohammadi Carpet",
    region: "Balkh Province",
    image: "images/carpet.svg",
    cultural: "Named after the town of Khal Mohammadi in Balkh province, these rugs are woven by Turkmen and northern Afghan families. The deep red comes from madder root, a natural dye used for centuries, and each geometric motif carries tribal meaning rather than being purely decorative.",
    materials: "Hand-spun wool on a cotton foundation, dyed with natural madder root.",
    desc: "A hand-knotted wool rug in deep madder reds, woven in northern Afghanistan. Its bold geometric motifs are memorized and passed down through generations of weaving families."
  },
  pottery: {
    name: "Lapis Blue Pottery",
    region: "Mazar-i-Sharif",
    image: "images/pottery.svg",
    cultural: "Made in workshops near the blue-tiled shrine of Hazrat Ali, the glaze colors echo the shrine's famous tilework — a style that has defined the craft identity of Mazar-i-Sharif for generations.",
    materials: "Local clay, lapis and turquoise glaze, white slip decoration, wood-fired kiln.",
    desc: "Vases and bowls glazed in lapis and turquoise, made in the city famous for the blue-tiled shrine of Ali. Each piece is thrown on the wheel and painted by hand."
  },
  jewelry: {
    name: "Kuchi Silver Jewelry",
    region: "Kuchi Nomads",
    image: "images/jewelry.svg",
    cultural: "The Kuchi are nomadic artisans who have traveled Afghanistan's trade routes for generations. Their jewelry doubled as portable wealth — coins, silver and beads were worn rather than stored, so a family's savings could be carried from camp to camp.",
    materials: "Hammered silver, vintage coins, colored glass beads, coral and carnelian.",
    desc: "A necklace of hammered silver, old coins and colored glass beads worn by nomadic Kuchi families. Traditionally, a family's wealth and history were worn as jewelry."
  },
  filigree: {
    name: "Silver Filigree Necklace",
    region: "Badakhshan",
    image: "images/filigree.svg",
    cultural: "Silversmithing in Badakhshan's Wakhan corridor blends Afghan, Tibetan and Central Asian influences — designs travel with traders and marriages along the Pamir trade routes. Filigree work, turning fine silver wire into lace-like patterns, is passed from master to apprentice.",
    materials: "Fine silver wire (filigree), granulated silver beads, turquoise and carnelian accents.",
    desc: "Fine silver wire coiled into lace-like patterns, accented with turquoise and carnelian — the delicate filigree work of Badakhshan's Wakhan corridor silversmiths."
  },
  belt: {
    name: "Silver Belt Buckle",
    region: "Mazar-i-Sharif",
    image: "images/belt.svg",
    cultural: "Ornate belt buckles are part of northern Afghan formal dress for both men and women, worn over the chapan robe at weddings and festivals. Mazar-i-Sharif silversmiths engrave them with the same geometric stars found on the city's tilework.",
    materials: "Hammered and engraved silver on a leather strap, with brass rivets.",
    desc: "An engraved silver buckle worn over the chapan robe at weddings and festivals, decorated with the same geometric stars found on the tilework of the Blue Mosque."
  },
  lapis: {
    name: "Lapis Lazuli Stone",
    region: "Badakhshan",
    image: "images/lapis.svg",
    cultural: "Badakhshan has supplied lapis lazuli to the world for more than 6,000 years — the blue in the funeral mask of Tutankhamun and in Renaissance paintings came from these mountains. The Sar-e-Sang mines remain the oldest continuously worked gem mines on Earth.",
    materials: "Raw lapis lazuli (lazurite with gold pyrite flecks and white calcite), hand-cut and polished.",
    desc: "Deep-blue lapis speckled with gold pyrite, cut from the Sar-e-Sang mines — the oldest continuously worked gem mines on Earth and the source of history's most famous blues."
  },
  ruby: {
    name: "Ruby & Spinel Gems",
    region: "Badakhshan",
    image: "images/ruby.svg",
    cultural: "For centuries, spinel and ruby from Afghan valleys were mistaken for true ruby by royal courts — the famous 'Balas rubies' of Mughal and Persian crowns were Afghan stones. Local miners still dig them by hand, high in the mountains.",
    materials: "Natural ruby and spinel crystals, hand-cut and polished.",
    desc: "Hand-cut ruby and spinel from Afghanistan's high valleys — the stones once prized as “Balas rubies” in Mughal and Persian crowns, mined without machines for centuries."
  },
  embroidery: {
    name: "Hand Embroidery",
    region: "Herat & Kabul",
    image: "images/embroidery.svg",
    cultural: "Embroidery is one of the first skills taught to girls in Afghan households, practiced in sewing circles called dastgah. Different regions favor different stitches, and a bride's trousseau traditionally showed off her needlework.",
    materials: "Silk and cotton thread on cotton or silk ground cloth.",
    desc: "Silk and cotton thread stitched into floral patterns for dresses and household cloths. The craft is taught from mother to daughter, often starting in early childhood."
  },
  tikai: {
    name: "Tajik Embroidered Cap",
    region: "Kunduz & Baghlan",
    image: "images/tikai.svg",
    cultural: "The tikai is worn by Tajik men and boys of northern Afghanistan, especially on Fridays and holidays. Densely stitched with tulip and medallion motifs, a fine tikai can take weeks — the pattern often identifies the wearer's home district.",
    materials: "Cotton or velvet base, silk and metallic thread, hand embroidery.",
    desc: "A tikai skullcap densely stitched with tulip and medallion motifs in silk and metallic thread — worn on Fridays and holidays, its pattern often identifies the wearer's home district."
  },
  atlas: {
    name: "Atlas Silk Fabric",
    region: "Balkh Province",
    image: "images/atlas.svg",
    cultural: "Atlas (ikat) weaving is a northern specialty: Tajik and Uzbek weavers in Balkh tie and dye the threads before weaving, and the characteristic blurred edges are the signature of true ikat. The bright gold and crimson cloths become wedding dresses and robes.",
    materials: "Silk warp, cotton weft, dyes applied before weaving on a hand loom.",
    desc: "Hand-woven ikat silk with the classic blurred-edge pattern in gold and crimson — the bright cloth used for northern Afghan wedding dresses and robes."
  },
  woodwork: {
    name: "Carved Walnut Woodwork",
    region: "Herat",
    image: "images/woodwork.svg",
    cultural: "Herat's master woodcarvers have decorated mosques, madrasas and homes for centuries. The repeating geometric patterns follow Islamic design principles — infinite patterns with no beginning and no end.",
    materials: "Afghan walnut wood, hand chisels, natural oil finish, wooden joints (no nails).",
    desc: "Cabinet doors, frames and boxes cut from Afghan walnut, decorated with repeating geometric patterns. No nails are used — the panels fit together with wooden joints."
  },
  felt: {
    name: "Namad Felt Slippers",
    region: "Central Highlands",
    image: "images/felt.svg",
    cultural: "Felt-making is one of Central Asia's oldest crafts, shared across the Afghan highlands. Wool is pressed with water and rolling tools called chigir, and the same technique once made the homes of nomadic peoples.",
    materials: "Sheep's wool, natural dyes, cotton stitching.",
    desc: "Wool rolled and pressed into thick felt, then cut and stitched into warm slippers with bright patterns. A craft perfectly suited to the cold mountain winters."
  }
};

const modal = document.getElementById("product-modal");
const modalImg = document.getElementById("modal-img");
const modalRegion = document.getElementById("modal-region");
const modalTitle = document.getElementById("modal-title");
const modalCultural = document.getElementById("modal-cultural");
const modalMaterials = document.getElementById("modal-materials");
const modalDesc = document.getElementById("modal-desc");

let lastFocused = null;

function openProduct(id) {
  const product = PRODUCTS[id];
  if (!product) return;

  lastFocused = document.activeElement;
  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalRegion.textContent = product.region;
  modalTitle.textContent = product.name;
  modalCultural.textContent = product.cultural;
  modalMaterials.textContent = product.materials;
  modalDesc.textContent = product.desc;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeProduct() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".card[data-id]").forEach((card) => {
  card.addEventListener("click", () => openProduct(card.dataset.id));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProduct(card.dataset.id);
    }
  });
});

modal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-close")) closeProduct();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProduct();
});

// Highlight the nav section currently in view
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav a");

function updateNav() {
  let current = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.style.color = link.getAttribute("href") === "#" + current ? "var(--accent)" : "";
  });
}

window.addEventListener("scroll", updateNav, { passive: true });
updateNav();
