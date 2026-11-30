let editingCard = null;

// main containers
const recordsContainer =
document.getElementById("recordsContainer");

const emptyState =
document.getElementById("emptyState");

document
.getElementById("focusFormBtn")
.addEventListener(
    "click",
    function () {

        document
        .getElementById("recordFormArea")
        .scrollIntoView({
            behavior: "smooth"
        });

    }
);

//DELETE

function attachDelete(card) {

    const deleteButton =
    card.querySelector(".delete-btn");

    deleteButton.addEventListener(
        "click",
        function () {

            const answer =
            confirm(
                "Delete this record?"
            );

            if (!answer) {
                return;
            }

            card.remove();

            const cards =
            document.querySelectorAll(
                ".record-card"
            );

        }
    );

}

//EDIT

function attachEdit(card) {

    const editButton =
    card.querySelector(".edit-btn");

    editButton.addEventListener(
        "click",
        function () {

            editingCard = card;

            document
            .getElementById("subject")
            .value =
            card.dataset.subject;

            document
            .getElementById("topic")
            .value =
            card.dataset.topic;

            document
            .getElementById("assignment")
            .value =
            card.dataset.assignment;

            document
            .getElementById("classDate")
            .value =
            card.dataset.classdate;

            document
            .getElementById("deadline")
            .value =
            card.dataset.deadline;

            document
            .getElementById("notes")
            .value =
            card.dataset.notes;

            document
            .getElementById("recordFormArea")
            .scrollIntoView({
                behavior: "smooth"
            });

        }
    );

}

// SEARCH ALL ASSIGNMENT CARDS

const searchBtn =
    document.getElementById("searchBtn");

if (searchBtn) {

    searchBtn.addEventListener(
        "click",
        function () {

            alert("Searching...");

            const searchText =
                document.getElementById("searchInput")
                    .value
                    .toLowerCase();

            const latestAssignment =
                document.getElementById(
                    "latestAssignmentContent"
                );

            const content =
                latestAssignment.textContent
                    .toLowerCase();

            alert(content);

            if (!content.includes(searchText)) {

                latestAssignment.style.display =
                    "none";

            } else {

                latestAssignment.style.display =
                    "block";

            }

        }
    );

}
