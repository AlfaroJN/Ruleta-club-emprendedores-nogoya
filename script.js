/* =============================
   PREMIOS
============================= */

let prizes = [

    {
        name: "10% OFF",
        color: "#ff4d4d",
        image: ""
    },

    {
        name: "Café Gratis",
        color: "#4da6ff",
        image: ""
    },

    {
        name: "Producto Gratis",
        color: "#66ff66",
        image: ""
    }

];

/* =============================
   ELEMENTOS HTML
============================= */

const canvas =
    document.getElementById("wheelCanvas");

const ctx =
    canvas.getContext("2d");

const wheel =
    document.getElementById("wheel");

const settingsBtn =
    document.getElementById("settingsBtn");

const settingsPanel =
    document.getElementById("settingsPanel");

const prizeList =
    document.getElementById("prizeList");

const newPrizeName =
    document.getElementById("newPrizeName");

const newPrizeColor =
    document.getElementById("newPrizeColor");

const addPrizeBtn =
    document.getElementById("addPrizeBtn");

const prizeModal =
    document.getElementById("prizeModal");

const prizeText =
    document.getElementById("prizeText");

const prizeImage =
    document.getElementById("prizeImage");

const closeModalBtn =
    document.getElementById("closeModalBtn");

/* =============================
   VARIABLES
============================= */

let rotation = 0;

let spinning = false;

/* =============================
   STORAGE
============================= */

loadPrizes();

/* =============================
   DIBUJAR RULETA
============================= */

function drawWheel() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const centerX =
        canvas.width / 2;

    const centerY =
        canvas.height / 2;

    const radius = 250;

    const anglePerPrize =
        (2 * Math.PI) / prizes.length;

    prizes.forEach((prize, index) => {

        const startAngle =
            index * anglePerPrize;

        const endAngle =
            startAngle + anglePerPrize;

        /* SEGMENTO */

        ctx.beginPath();

        ctx.moveTo(centerX, centerY);

        ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            endAngle
        );

        ctx.fillStyle =
            prize.color;

        ctx.fill();

        /* BORDE */

        ctx.strokeStyle =
            "#fff";

        ctx.lineWidth = 4;

        ctx.stroke();

        /* TEXTO */

        ctx.save();

        ctx.translate(
            centerX,
            centerY
        );

        ctx.rotate(
            startAngle +
            anglePerPrize / 2
        );

        ctx.fillStyle =
            "#111";

        ctx.font =
            "bold 18px Arial";

        ctx.textAlign =
            "right";

        ctx.fillText(
            prize.name,
            radius - 30,
            10
        );

        ctx.restore();
    });
}

/* =============================
   GIRAR RULETA
============================= */

function spinWheel() {

    if (spinning || prizes.length === 0)
        return;

    spinning = true;

    const extraRotation =
        Math.floor(Math.random() * 360)
        + 360 * 5;

    rotation += extraRotation;

    wheel.style.transform =
        `rotate(${rotation}deg)`;

    setTimeout(() => {

        const normalizedRotation =
            rotation % 360;

        const anglePerPrize =
            360 / prizes.length;

        const correctedAngle =
            (360 - normalizedRotation)
            % 360;

        const selectedIndex =
            Math.floor(
                correctedAngle /
                anglePerPrize
            );

        const selectedPrize =
            prizes[selectedIndex];

        showPrize(selectedPrize);

        spinning = false;

    }, 5000);
}

/* =============================
   MOSTRAR PREMIO
============================= */

function showPrize(prize) {

    prizeText.textContent =
        prize.name;

    if (prize.image) {

        prizeImage.src =
            prize.image;

        prizeImage.classList
            .remove("hidden");

    } else {

        prizeImage.classList
            .add("hidden");
    }

    prizeModal.classList
        .remove("hidden");
}

/* =============================
   MODAL
============================= */

closeModalBtn.addEventListener(
    "click",
    () => {

        prizeModal.classList
            .add("hidden");
    }
);

/* =============================
   CONFIG
============================= */

settingsBtn.addEventListener(
    "click",
    () => {

        settingsPanel.classList
            .toggle("hidden");
    }
);

/* =============================
   BASE64
============================= */

function fileToBase64(file) {

    return new Promise((resolve) => {

        const reader =
            new FileReader();

        reader.onload = () => {

            resolve(reader.result);
        };

        reader.readAsDataURL(file);
    });
}

/* =============================
   AGREGAR PREMIO
============================= */

addPrizeBtn.addEventListener(
    "click",

    () => {

        const name =
            newPrizeName.value.trim();

        const color =
            newPrizeColor.value;

        if (!name) return;

        prizes.push({

            name,
            color,
            image: ""
        });

        savePrizes();

        renderPrizeList();

        drawWheel();

        newPrizeName.value = "";
    }
);

/* =============================
   RENDER LISTA
============================= */

function renderPrizeList() {

    prizeList.innerHTML = "";

    prizes.forEach((prize, index) => {

        const div =
            document.createElement("div");

        div.className =
            "prize-item";

        div.innerHTML = `

            <label>Nombre</label>

            <input
                type="text"
                value="${prize.name}"
                data-index="${index}"
                class="edit-name"
            >

            <label>Color</label>

            <input
                type="color"
                value="${prize.color}"
                data-index="${index}"
                class="edit-color"
            >

            <label>Imagen</label>

            <input
                type="file"
                accept="image/*"
                data-index="${index}"
                class="edit-image"
            >

            ${
                prize.image
                ?
                `<img
                    src="${prize.image}"
                    class="preview-image"
                >`
                :
                ""
            }

            ${
                prize.image
                ?
                `
                <button
                    class="remove-image-btn"
                    data-index="${index}"
                >
                    Quitar imagen
                </button>
                `
                :
                ""
            }

            <button
                class="delete-btn"
                data-index="${index}"
            >
                Eliminar premio
            </button>
        `;

        prizeList.appendChild(div);
    });

    addEditEvents();
}

/* =============================
   EVENTOS EDICION
============================= */

function addEditEvents() {

    /* NOMBRE */

    document
        .querySelectorAll(".edit-name")
        .forEach(input => {

            input.addEventListener(
                "input",
                e => {

                    const index =
                        e.target.dataset.index;

                    prizes[index].name =
                        e.target.value;

                    savePrizes();

                    drawWheel();
                }
            );
        });

    /* COLOR */

    document
        .querySelectorAll(".edit-color")
        .forEach(input => {

            input.addEventListener(
                "input",
                e => {

                    const index =
                        e.target.dataset.index;

                    prizes[index].color =
                        e.target.value;

                    savePrizes();

                    drawWheel();
                }
            );
        });

    /* IMAGEN */

    document
        .querySelectorAll(".edit-image")
        .forEach(input => {

            input.addEventListener(
                "change",

                async e => {

                    const index =
                        e.target.dataset.index;

                    const file =
                        e.target.files[0];

                    if (!file) return;

                    const image =
                        await fileToBase64(file);

                    prizes[index].image =
                        image;

                    savePrizes();

                    renderPrizeList();
                }
            );
        });

    /* QUITAR IMAGEN */

    document
        .querySelectorAll(".remove-image-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                e => {

                    const index =
                        e.target.dataset.index;

                    prizes[index].image =
                        "";

                    savePrizes();

                    renderPrizeList();
                }
            );
        });

    /* ELIMINAR */

    document
        .querySelectorAll(".delete-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                e => {

                    const index =
                        e.target.dataset.index;

                    prizes.splice(index, 1);

                    savePrizes();

                    renderPrizeList();

                    drawWheel();
                }
            );
        });
}

/* =============================
   STORAGE
============================= */

function savePrizes() {

    localStorage.setItem(
        "wheelPrizes",
        JSON.stringify(prizes)
    );
}

function loadPrizes() {

    const saved =
        localStorage.getItem(
            "wheelPrizes"
        );

    if (saved) {

        prizes =
            JSON.parse(saved);
    }
}

/* =============================
   EVENTOS
============================= */

wheel.addEventListener(
    "click",
    spinWheel
);

/* =============================
   INICIAR
============================= */

renderPrizeList();

drawWheel();