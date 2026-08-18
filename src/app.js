// ============================================================
// AR — Store Configuration
// ============================================================

// سيب الرقم فاضي حاليًا.
// لما تجهز رقم WhatsApp اكتبه بصيغة دولية بدون +
// مثال: "2010XXXXXXXXX"
const WHATSAPP_NUMBER = "";

const SHIPPING = 60;

const PRICES = {
  1: 800,
  2: 1500,
  3: 2200,
  4: 3000,
  5: 3700,
  6: 4400,
  7: 5200,
  8: 5900,
  9: 6600,
  10: 7400,
};

const COLORS = [
  {
    name: "Black",
    nameAr: "أسود",
    hex: "#171614",
  },
  {
    name: "White",
    nameAr: "أبيض",
    hex: "#FFFFFF",
  },
];

const SIZES = [
  "Medium",
  "Large",
  "XL",
  "2XL",
];


// ============================================================
// State
// ============================================================

let piecesCount = 1;

const selectedColors = {};
const selectedSizes = {};


// ============================================================
// Helpers
// ============================================================

const $ = (selector) => document.querySelector(selector);

function formatEGP(value) {
  return `${value.toLocaleString("en-US")} ج.م`;
}

function getProductPrice() {
  return PRICES[piecesCount];
}

function getTotalPrice() {
  return getProductPrice() + SHIPPING;
}


// ============================================================
// Render Offers
// ============================================================

function renderOffers() {
  const priceGrid = $("#priceGrid");

  if (!priceGrid) return;

  priceGrid.innerHTML = "";

  Object.entries(PRICES).forEach(([count, price]) => {
    const amount = Number(count);

    const button = document.createElement("button");

    button.type = "button";

    button.dataset.pieceCount = amount;

    button.className = `
      border
      p-4
      text-center
      transition
      duration-300
      hover:-translate-y-1
      hover:shadow-lg
      ${
        amount === piecesCount
          ? "border-[#171614] bg-[#171614] text-white"
          : "border-[#E5E0D8] bg-[#FBF9F5] text-[#171614]"
      }
    `;

    button.innerHTML = `
      <span class="block text-sm font-extrabold sm:text-base">
        ${amount} ${amount === 1 ? "قطعة" : "قطع"}
      </span>

      <span class="mt-1 block text-lg font-extrabold text-[#C86D51]">
        ${formatEGP(price)}
      </span>
    `;

    button.addEventListener("click", () => {
      setPieces(amount);
    });

    priceGrid.appendChild(button);
  });
}


// ============================================================
// Render Product Pieces
// ============================================================

function renderPieces() {
  const container = $("#piecesContainer");

  if (!container) return;

  container.innerHTML = "";

  for (let i = 1; i <= piecesCount; i++) {

    const selectedColor =
      selectedColors[i] || COLORS[0].name;

    const selectedSize =
      selectedSizes[i] || "Large";


    const pieceCard = document.createElement("article");

    pieceCard.className = `
      border
      border-[#E5E0D8]
      bg-[#F3EEE7]/20
      p-5
      shadow-sm
      transition
      duration-300
      hover:-translate-y-1
      hover:shadow-xl
      sm:p-7
    `;


    pieceCard.innerHTML = `

      <!-- Piece Header -->

      <div class="mb-6 flex items-center justify-between border-b border-[#E5E0D8] pb-4">

        <h3 class="text-lg font-extrabold sm:text-xl">
          القطعة ${i}
        </h3>

        <span
          class="rounded-full bg-[#C86D51]/10 px-3 py-1 text-[10px] font-bold text-[#C86D51]"
        >
          SELECT
        </span>

      </div>


      <!-- Color -->

      <div class="mb-7">

        <div class="mb-4 flex items-center justify-between">

          <label class="text-sm font-bold">
            اختر اللون
          </label>

          <span
            id="color-label-${i}"
            class="text-xs font-bold text-[#787570]"
          >
            ${
              COLORS.find(
                color => color.name === selectedColor
              )?.nameAr || "أسود"
            }
          </span>

        </div>


        <div class="flex gap-4">

          ${COLORS.map((color) => {

            const isSelected =
              color.name === selectedColor;

            return `

              <button
                type="button"
                data-color-piece="${i}"
                data-color="${color.name}"
                title="${color.nameAr}"
                aria-label="${color.nameAr}"

                class="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  border-2
                  transition
                  duration-300
                  hover:scale-110
                  ${
                    isSelected
                      ? "border-[#C86D51] ring-2 ring-[#E5E0D8]"
                      : "border-[#E5E0D8]"
                  }
                "

                style="
                  background-color:${color.hex};
                "
              >

                ${
                  isSelected
                    ? `
                      <span
                        class="${
                          color.name === "White"
                            ? "text-black"
                            : "text-white"
                        } text-sm font-black"
                      >
                        ✓
                      </span>
                    `
                    : ""
                }

              </button>

            `;

          }).join("")}

        </div>

      </div>


      <!-- Size -->

      <div>

        <label class="mb-3 block text-sm font-bold">
          اختر المقاس
        </label>

        <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">

          ${SIZES.map((size) => {

            const isSelected =
              size === selectedSize;

            return `

              <button
                type="button"

                data-size-piece="${i}"
                data-size="${size}"

                class="
                  border
                  px-3
                  py-3
                  text-center
                  text-xs
                  font-bold
                  transition
                  duration-300

                  ${
                    isSelected
                      ? "border-[#171614] bg-[#171614] text-white"
                      : "border-[#E5E0D8] bg-[#FBF9F5] hover:border-[#171614]"
                  }
                "
              >
                ${size}
              </button>

            `;

          }).join("")}

        </div>

      </div>

    `;


    container.appendChild(pieceCard);
  }


  bindPieceEvents();
}


// ============================================================
// Bind Color & Size Events
// ============================================================

function bindPieceEvents() {

  // -------------------------
  // Colors
  // -------------------------

  document
    .querySelectorAll("[data-color-piece]")
    .forEach((button) => {

      button.addEventListener("click", () => {

        const piece =
          Number(button.dataset.colorPiece);

        const color =
          button.dataset.color;


        selectedColors[piece] = color;


        renderPieces();
      });

    });


  // -------------------------
  // Sizes
  // -------------------------

  document
    .querySelectorAll("[data-size-piece]")
    .forEach((button) => {

      button.addEventListener("click", () => {

        const piece =
          Number(button.dataset.sizePiece);

        const size =
          button.dataset.size;


        selectedSizes[piece] = size;


        renderPieces();
      });

    });

}


// ============================================================
// Update Prices
// ============================================================

function updatePrices() {

  const productPrice =
    getProductPrice();

  const total =
    getTotalPrice();


  // Hero

  const heroPrice =
    $("#heroPrice");

  if (heroPrice) {
    heroPrice.textContent =
      formatEGP(productPrice);
  }


  const heroOldPrice =
    $("#heroOldPrice");

  if (heroOldPrice) {
    heroOldPrice.textContent =
      formatEGP(piecesCount * 1000);
  }


  // Checkout

  const summaryProducts =
    $("#summaryProducts");

  if (summaryProducts) {
    summaryProducts.textContent =
      formatEGP(productPrice);
  }


  const summaryTotal =
    $("#summaryTotal");

  if (summaryTotal) {
    summaryTotal.textContent =
      formatEGP(total);
  }


  // Bottom bar

  const bottomTotal =
    $("#bottomTotal");

  if (bottomTotal) {
    bottomTotal.textContent =
      formatEGP(total);
  }


  const bottomPieces =
    $("#bottomPieces");

  if (bottomPieces) {
    bottomPieces.textContent =
      piecesCount;
  }


  const piecesLabel =
    $("#piecesLabel");

  if (piecesLabel) {

    piecesLabel.textContent =
      piecesCount === 1
        ? "1 قطعة"
        : `${piecesCount} قطع`;

  }


  renderOffers();
}


// ============================================================
// Change Number Of Pieces
// ============================================================

function setPieces(count) {

  piecesCount =
    Math.max(
      1,
      Math.min(10, count)
    );


  updatePrices();

  renderPieces();

}


// ============================================================
// WhatsApp Message
// ============================================================

function buildWhatsAppMessage() {

  const productPrice =
    getProductPrice();

  const total =
    getTotalPrice();


  const customerName =
    $("#customerName")?.value.trim();

  const customerPhone =
    $("#customerPhone")?.value.trim();

  const customerAddress =
    $("#customerAddress")?.value.trim();


  const lines = [

    "Hello, I would like to place a new AR order.",

    "",

    `Name: ${customerName}`,
    `Phone: ${customerPhone}`,
    `Address: ${customerAddress}`,

    "",

    `Quantity: ${piecesCount}`,
    `Products: ${formatEGP(productPrice)}`,
    `Shipping: ${formatEGP(SHIPPING)}`,
    `Total: ${formatEGP(total)}`,

    "",

    "Order details:"

  ];


  for (let i = 1; i <= piecesCount; i++) {

    const color =
      selectedColors[i] || "Black";

    const size =
      selectedSizes[i] || "Large";


    lines.push(
      `Piece ${i}: Color (${color}) - Size (${size})`
    );

  }


  return lines.join("\n");
}


// ============================================================
// Order Form
// ============================================================

const orderForm =
  $("#orderForm");


if (orderForm) {

  orderForm.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();


      // -------------------------
      // WhatsApp number check
      // -------------------------

      if (!WHATSAPP_NUMBER) {

        alert(
          "رقم WhatsApp لسه مش متضاف. ضيف الرقم في app.js الأول."
        );

        return;
      }


      // -------------------------
      // Phone validation
      // -------------------------

      const phone =
        $("#customerPhone").value.trim();


      const phoneRegex =
        /^01[0-2,5][0-9]{8}$/;


      if (!phoneRegex.test(phone)) {

        alert(
          "يرجى إدخال رقم هاتف مصري صحيح مكون من 11 رقم."
        );

        return;
      }


      // -------------------------
      // Create message
      // -------------------------

      const message =
        encodeURIComponent(
          buildWhatsAppMessage()
        );


      // -------------------------
      // Open WhatsApp
      // -------------------------

      const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;


      window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

    }
  );

}


// ============================================================
// Bottom Quantity Buttons
// ============================================================

const minusBtn =
  $("#minusBtn");

const plusBtn =
  $("#plusBtn");


if (minusBtn) {

  minusBtn.addEventListener(
    "click",
    () => {

      setPieces(
        piecesCount - 1
      );

    }
  );

}


if (plusBtn) {

  plusBtn.addEventListener(
    "click",
    () => {

      setPieces(
        piecesCount + 1
      );

    }
  );

}


// ============================================================
// Initial Render
// ============================================================

updatePrices();

renderPieces();


// ============================================================
// Smooth Scroll
// ============================================================

document
  .querySelectorAll('a[href^="#"]')
  .forEach((link) => {

    link.addEventListener(
      "click",
      (event) => {

        const targetID =
          link.getAttribute("href");

        const target =
          document.querySelector(targetID);

        if (!target) return;


        event.preventDefault();


        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }
    );

  });