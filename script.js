// ===============================
// DEV-DYNASTY STATIC UI
// ===============================


// Show welcome message when page loads

window.addEventListener("load", function () {

    console.log(
        "DEV-DYNASTY Civic Platform Loaded Successfully"
    );

});


// ===============================
// GPS BUTTON
// ===============================

const gpsButton = document.querySelector(
    ".location-input button"
);

if (gpsButton) {

    gpsButton.addEventListener(
        "click",
        function () {

            const locationInput =
                document.querySelector(
                    ".location-input input"
                );

            if (!navigator.geolocation) {

                alert(
                    "GPS is not supported by your browser."
                );

                return;
            }

            navigator.geolocation.getCurrentPosition(

                function (position) {

                    const latitude =
                        position.coords.latitude;

                    const longitude =
                        position.coords.longitude;

                    locationInput.value =
                        `Lat: ${latitude.toFixed(6)}, ` +
                        `Lng: ${longitude.toFixed(6)}`;

                    alert(
                        "GPS location captured successfully!"
                    );

                },

                function () {

                    alert(
                        "Unable to access your location."
                    );

                }

            );

        }
    );

}


// ===============================
// REPORT BUTTON
// ===============================

const submitButton =
    document.querySelector(".submit-btn");

if (submitButton) {

    submitButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            alert(
                "Civic issue submitted successfully!\n\n" +
                "Complaint ID: CIV-1001"
            );

        }
    );

}


// ===============================
// TRACK BUTTON
// ===============================

const trackButton =
    document.querySelector(".search-box button");

if (trackButton) {

    trackButton.addEventListener(
        "click",
        function () {

            const input =
                document.querySelector(
                    ".search-box input"
                );

            if (input.value.trim() === "") {

                alert(
                    "Please enter a complaint ID."
                );

                return;
            }

            alert(
                "Complaint found!\n\n" +
                "Status: IN PROGRESS\n" +
                "Department: Road Department"
            );

        }
    );

}


// ===============================
// LOGIN BUTTON
// ===============================

const loginButton =
    document.querySelector(".login-btn");

if (loginButton) {

    loginButton.addEventListener(
        "click",
        function () {

            alert(
                "Login / Registration page will open here."
            );

        }
    );

}


// ===============================
// FILE UPLOAD
// ===============================

const fileInput =
    document.querySelector(
        ".upload input[type='file']"
    );

if (fileInput) {

    fileInput.addEventListener(
        "change",
        function () {

            if (fileInput.files.length > 0) {

                alert(
                    "Evidence selected:\n" +
                    fileInput.files[0].name
                );

            }

        }
    );

}