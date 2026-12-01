
document.addEventListener("DOMContentLoaded", function () {

    // GET ELEMENTS

    const form = document.getElementById("idForm");

    const photoInput = document.getElementById("photoInput");
    const companyLogo = document.getElementById("companyLogo");

    const downloadBtn = document.getElementById("downloadBtn");
    const printBtn = document.getElementById("printBtn");

    // DEFAULT IMAGES

    const defaultPhoto =
        "https://placehold.co/180x180/e9eef5/64748b?text=PHOTO";

    const defaultLogo =
        "https://placehold.co/80x80/ffffff/17365d?text=LOGO";

    let photoData = defaultPhoto;
    let logoData = defaultLogo;


    // INPUT TO PREVIEW MAPPING

    const fields = {
        fullName: "previewName",
        designation: "previewDesignation",
        employeeId: "previewId",
        department: "previewDepartment",
        email: "previewEmail",
        phone: "previewPhone",
        bloodGroup: "previewBlood",
        joiningDate: "previewJoining",
        address: "previewAddress",
        companyName: "previewCompany",
        validUntil: "previewValidity"
    };


    // FORMAT DATE

    function formatDate(value) {

        if (!value) {
            return "Not specified";
        }

        const date = new Date(value + "T00:00:00");

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }


    // UPDATE LIVE PREVIEW

    function updatePreview() {

        Object.keys(fields).forEach(function (inputId) {

            const input = document.getElementById(inputId);
            const preview = document.getElementById(fields[inputId]);

            let value = input.value.trim();

            if (inputId === "joiningDate" ||
                inputId === "validUntil") {

                value = formatDate(value);
            }

            if (!value) {

                const defaults = {
                    fullName: "YOUR NAME",
                    designation: "Your Designation",
                    employeeId: "EMP-000000",
                    companyName: "YOUR ORGANIZATION"
                };

                value = defaults[inputId] || "Not specified";
            }

            preview.textContent = value;

        });

    }


    // LISTEN FOR TYPING

    Object.keys(fields).forEach(function (inputId) {

        document.getElementById(inputId)
            .addEventListener("input", updatePreview);

        document.getElementById(inputId)
            .addEventListener("change", updatePreview);

    });


    // IMAGE UPLOAD FUNCTION

    function uploadImage(input, callback) {

        input.addEventListener("change", function () {

            const file = input.files[0];

            if (!file) return;

            if (!["image/jpeg", "image/png", "image/webp"]
                .includes(file.type)) {

                alert("Please upload a JPG, PNG or WEBP image.");
                input.value = "";
                return;
            }

            if (file.size > 5 * 1024 * 1024) {

                alert("Image size must be less than 5 MB.");
                input.value = "";
                return;
            }

            const reader = new FileReader();

            reader.onload = function (event) {
                callback(event.target.result);
            };

            reader.onerror = function () {
                alert("Unable to read this image. Please try another.");
            };

            reader.readAsDataURL(file);

        });

    }


    // PROFILE PHOTO UPLOAD

    uploadImage(photoInput, function (image) {

        photoData = image;

        document.getElementById("formPhoto").src = image;

        document.getElementById("previewPhoto").src = image;

    });


    // COMPANY LOGO UPLOAD

    uploadImage(companyLogo, function (image) {

        logoData = image;

        document.getElementById("previewLogo").src = image;

    });


    // FORM GENERATION

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {

            form.reportValidity();
            return;

        }

        updatePreview();

        alert("Your professional ID card has been generated successfully!");

        document.getElementById("idCard").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // DOWNLOAD ID CARD AS PNG

    downloadBtn.addEventListener("click", function () {

        const fullName =
            document.getElementById("fullName").value.trim();

        const employeeId =
            document.getElementById("employeeId").value.trim();

        const organization =
            document.getElementById("companyName").value.trim();

        if (!fullName || !employeeId || !organization) {

            alert("Please enter your name, ID number and organization name first.");
            return;

        }

        if (!form.checkValidity()) {

            form.reportValidity();
            return;

        }

        if (typeof html2canvas === "undefined") {

            alert("Download library could not load. Check your internet connection.");
            return;

        }

        downloadBtn.disabled = true;
        downloadBtn.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';

        html2canvas(document.getElementById("idCard"), {

            scale: 3,
            useCORS: true,
            backgroundColor: "#ffffff",
            logging: false

        }).then(function (canvas) {

            const link = document.createElement("a");

            const safeName = fullName
                .replace(/[^a-z0-9]/gi, "_");

            link.download = safeName + "_ID_Card.png";

            link.href = canvas.toDataURL("image/png");

            link.click();

        }).catch(function (error) {

            console.error("Download error:", error);

            alert("Unable to download the ID card. Please try again.");

        }).finally(function () {

            downloadBtn.disabled = false;

            downloadBtn.innerHTML =
                '<i class="fa-solid fa-download"></i> Download ID Card (PNG)';

        });

    });


    // PRINT ID CARD

    printBtn.addEventListener("click", function () {

        const fullName =
            document.getElementById("fullName").value.trim();

        const employeeId =
            document.getElementById("employeeId").value.trim();

        const organization =
            document.getElementById("companyName").value.trim();

        if (!fullName || !employeeId || !organization) {

            alert("Please fill in the required details first.");
            return;

        }

        if (!form.checkValidity()) {

            form.reportValidity();
            return;

        }

        window.print();

    });


    // RESET FORM

    form.addEventListener("reset", function () {

        setTimeout(function () {

            photoData = defaultPhoto;
            logoData = defaultLogo;

            photoInput.value = "";
            companyLogo.value = "";

            document.getElementById("formPhoto").src = defaultPhoto;
            document.getElementById("previewPhoto").src = defaultPhoto;
            document.getElementById("previewLogo").src = defaultLogo;

            updatePreview();

        }, 0);

    });


    // INITIAL PREVIEW

    updatePreview();

});
