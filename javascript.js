
const form = document.querySelector("#search");
const qrcode = document.querySelector("#qrcode");
const error = document.querySelector("#error");

document.getElementById("style").addEventListener("change", generateQR);
document.getElementById("bgColor").addEventListener("input", generateQR);

let qr;

form.addEventListener("submit", (e) => {
    e.preventDefault();
    generateQR();
})

function generateQR() {

    const text = document.querySelector("#text");
    const style = document.getElementById("style").value;


    // const color = document.querySelector("#color").value;
    const bgColor = document.querySelector("#bgColor").value;
    document.querySelector("#search button").disabled = true;

    const urlText = text.value.trim();
    if (!urlText) {
        error.innerHTML = "please enter valid Text or URL";
        return;
    }

    qrcode.innerHTML = "";

    let isValidURL = false;

    try {
        new URL(urlText.startsWith("http") ? urlText : "https://" + text);
        isValidURL = true;
    } catch (err) {
        isValidURL = false;
    }

    if (!isValidURL) {
        error.innerHTML = "Invalid URL format";
        return;
    }

    qr = new QRCodeStyling({
        width: 250,
        height: 250,
        data: "",
    });

    qr.append(qrcode);

    qr.update({
        data: text,
        dotsOptions: {
            color: "#000000",
            type: style   // 🔥 THIS CHANGES DESIGN
        },
        backgroundOptions: {
            color: bgColor
        },
        cornersSquareOptions: {
            type: style === "dots" ? "extra-rounded" : "square"
        }
    });
    // 
    document.querySelector("#search button").disabled = false;
};

function downloadQR() {
    if (!qr) {
        alert("Generate QR first");
        return;
    }

    qr.download({
        name: "qr-code",
        extension: "png"
    });
}

function openURL() {
    if (!text) {
        alert("Generate QR Code first");
        return;
    }

    let url = text.value.trim();
    if (!url.startsWith("http")) {
        url = "https://" + url;
    }
    window.open(url, "_blank");
}




