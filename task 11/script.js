/* =========================================
   MOBILE SIDEBAR
========================================= */

const mobileMenu = document.getElementById("mobileMenu");
const sidebar = document.getElementById("sidebar");

if (mobileMenu && sidebar) {

    mobileMenu.addEventListener("click", function () {

        sidebar.classList.toggle("open");

    });

}


/* =========================================
   DESCRIPTION CHARACTER COUNTER
========================================= */

const description =
    document.getElementById("description");

const characterCount =
    document.getElementById("characterCount");

if (description && characterCount) {

    description.addEventListener("input", function () {

        characterCount.textContent =
            this.value.length;

    });

}


/* =========================================
   PHOTO UPLOAD
========================================= */

const photo =
    document.getElementById("photo");

const fileName =
    document.getElementById("fileName");

if (photo && fileName) {

    photo.addEventListener("change", function () {

        if (this.files.length > 0) {

            fileName.textContent =
                this.files[0].name;

        } else {

            fileName.textContent =
                "Add another photo";

        }

    });

}


/* =========================================
   COMPLAINT FORM
========================================= */

const complaintForm =
    document.getElementById("complaintForm");

if (complaintForm) {

    complaintForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const title =
                document.getElementById("title").value.trim();

            const description =
                document.getElementById("description").value.trim();

            if (!title || !description) {

                alert(
                    "Please fill in the required fields."
                );

                return;

            }


            /*
             * Generate a simple complaint ID.
             */

            const randomNumber =
                Math.floor(
                    10000 + Math.random() * 90000
                );

            const complaintId =
                "CMP-2025-" + randomNumber;


            /*
             * Store the complaint locally.
             */

            const complaint = {

                id: complaintId,

                student:
                    document.getElementById(
                        "studentName"
                    ).value,

                class:
                    document.getElementById(
                        "studentClass"
                    ).value,

                category:
                    document.getElementById(
                        "category"
                    ).value,

                priority:
                    document.getElementById(
                        "priority"
                    ).value,

                title: title,

                description: description,

                status: "Pending",

                date:
                    new Date().toLocaleDateString(
                        "en-GB"
                    )

            };


            localStorage.setItem(
                "latestComplaint",
                JSON.stringify(complaint)
            );


            localStorage.setItem(
                "complaintId",
                complaintId
            );


            /*
             * Go to confirmation page.
             */

            window.location.href =
                "confirmation.html";

        }
    );

}


/* =========================================
   CONFIRMATION ID
========================================= */

const confirmationId =
    document.getElementById("confirmationId");

if (confirmationId) {

    const savedId =
        localStorage.getItem("complaintId");

    if (savedId) {

        confirmationId.textContent =
            savedId;

    }

}


/* =========================================
   SEARCH COMPLAINTS
========================================= */

const searchComplaint =
    document.getElementById(
        "searchComplaint"
    );

const statusFilter =
    document.getElementById(
        "statusFilter"
    );


function filterComplaints() {

    const table =
        document.getElementById(
            "complaintsTable"
        );

    if (!table) {
        return;
    }

    const search =
        searchComplaint
            ? searchComplaint.value.toLowerCase()
            : "";

    const status =
        statusFilter
            ? statusFilter.value
            : "all";


    const rows =
        table.querySelectorAll(
            "tbody tr"
        );


    rows.forEach(function (row) {

        const text =
            row.textContent.toLowerCase();

        const statusText =
            row
                .querySelector(".status")
                ?.textContent
                .trim();


        const matchesSearch =
            text.includes(search);


        const matchesStatus =
            status === "all" ||
            statusText === status;


        row.style.display =
            matchesSearch &&
            matchesStatus
                ? ""
                : "none";

    });

}


if (searchComplaint) {

    searchComplaint.addEventListener(
        "input",
        filterComplaints
    );

}

if (statusFilter) {

    statusFilter.addEventListener(
        "change",
        filterComplaints
    );

}


/* =========================================
   VIEW COMPLAINT
========================================= */

function showComplaint(id) {

    const complaint =
        JSON.parse(
            localStorage.getItem(
                "latestComplaint"
            )
        );


    if (
        complaint &&
        complaint.id === id
    ) {

        alert(
            "Complaint Details\n\n" +

            "Reference ID: " +
            complaint.id +

            "\n\nTitle: " +
            complaint.title +

            "\nCategory: " +
            complaint.category +

            "\nPriority: " +
            complaint.priority +

            "\nStatus: " +
            complaint.status +

            "\nDate: " +
            complaint.date
        );

        return;

    }


    alert(
        "Complaint ID: " +
        id +
        "\n\n" +
        "This complaint is currently being processed."
    );

}


/* =========================================
   LOAD NEW COMPLAINT INTO TABLE
========================================= */

function loadLatestComplaint() {

    const complaint =
        JSON.parse(
            localStorage.getItem(
                "latestComplaint"
            )
        );


    if (!complaint) {
        return;
    }


    const table =
        document.querySelector(
            "#complaintsTable tbody"
        );


    if (!table) {
        return;
    }


    /*
     * Prevent duplicate insertion.
     */

    if (
        table.querySelector(
            `[data-id="${complaint.id}"]`
        )
    ) {

        return;

    }


    const row =
        document.createElement("tr");

    row.setAttribute(
        "data-id",
        complaint.id
    );


    row.innerHTML = `

        <td>
            ${complaint.id}
        </td>

        <td>
            ${complaint.title}
        </td>

        <td>
            ${complaint.category}
        </td>

        <td>
            <span class="priority ${complaint.priority.toLowerCase()}">
                ● ${complaint.priority}
            </span>
        </td>

        <td>
            <span class="status pending">
                Pending
            </span>
        </td>

        <td>
            ${complaint.date}
        </td>

        <td>
            <button
                class="table-action"
                onclick="showComplaint('${complaint.id}')"
            >
                View
            </button>
        </td>

    `;


    table.prepend(row);

}


loadLatestComplaint();
