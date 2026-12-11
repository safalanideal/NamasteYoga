(() => {

    const yogaData = {

        back: [
            { pose: "Cobra Pose", image: "/images/homepage/yogaposefinder/yogaposes/cobra.jpg",
            description: "Relieves back pain and improves spinal mobility"},
            { pose: "Child Pose", image: "/images/homepage/yogaposefinder/yogaposes/childpose.jpg" },
            { pose: "Bridge Pose", image: "/images/homepage/yogaposefinder/yogaposes/bridgepose.jpg" }
        ],

        knee: [
            { pose: "Chair Pose", image: "/images/homepage/yogaposefinder/yogaposes/chairpose.jpg" },
            { pose: "Bridge Pose", image: "/images/homepage/yogaposefinder/yogaposes/bridgepose.jpg" }
        ],

        obesity: [
            { pose: "Surya Namaskar", image: "/images/homepage/yogaposefinder/yogaposes/suryanamaskar.jpg" }
        ],

        sciatica: [
            { pose: "Pigeon Pose", image: "/images/homepage/yogaposefinder/yogaposes/pigeon.jpg" },
            { pose: "Seated Forward Bend", image: "/images/homepage/yogaposefinder/yogaposes/seatedbend.jpg" }
        ],

        bp: [
            { pose: "Shavasana", image: "/images/homepage/yogaposefinder/yogaposes/shavasana.jpg" }
        ],

        diabetes: [
            { pose: "Mandukasana", image: "/images/homepage/yogaposefinder/yogaposes/mandukasana.jpg" }
        ],

        uricacid: [
            { pose: "Vajrasana", image: "/images/homepage/yogaposefinder/yogaposes/vajrasana.jpg" }
        ],

        depression: [
            { pose: "Child Pose", image: "/images/homepage/yogaposefinder/yogaposes/childpose.jpg" }
        ],

        anxiety: [
            { pose: "Balasana", image: "/images/homepage/yogaposefinder/yogaposes/balasana.jpg" }
        ],

        heart: [
            { pose: "Tadasana", image: "/images/homepage/yogaposefinder/yogaposes/tadasana.jpg" }
        ],

        constipation: [
            { pose: "Pawanmuktasana", image: "/images/homepage/yogaposefinder/yogaposes/pawanmuktasana.jpg" }
        ],

        insomnia: [
            { pose: "Viparita Karani", image: "/images/homepage/yogaposefinder/yogaposes/viparitakarani.jpg" }
        ]

    };

    const problems = [

{
    title: "Back Pain",
    key: "back",
    image: "Images/homepage/yogaposefinder/backpain.jpg"
},

{
    title: "Knee Pain",
    key: "knee",
    image: "Images/homepage/yogaposefinder/kneepain.jpg"
},

{
    title: "Obesity/Weight Loss",
    key: "obesity",
    image: "Images/homepage/yogaposefinder/obesity.jpg"
},

{
    title: "Sciatica Pain",
    key: "sciatica",
    image: "Images/homepage/yogaposefinder/sciatica.jpg"
},

{
    title: "High/Low BP",
    key: "bp",
    image: "Images/homepage/yogaposefinder/bp.jpg"
},

{
    title: "Diabetes/Sugar",
    key: "diabetes",
    image: "Images/homepage/yogaposefinder/diabetes.jpg"
},

{
    title: "Uric Acid",
    key: "uricacid",
    image: "Images/homepage/yogaposefinder/uricacid.jpg"
},

{
    title: "Depression",
    key: "depression",
    image: "Images/homepage/yogaposefinder/depression.jpg"
},

{
    title: "Stress and Anxiety",
    key: "anxiety",
    image: "Images/homepage/yogaposefinder/anxiety.jpg"
},

{
    title: "Heart Problems",
    key: "heart",
    image: "Images/homepage/yogaposefinder/heart.jpg"
},

{
    title: "Indigestion /Constipation",
    key: "constipation",
    image: "Images/homepage/yogaposefinder/constipation.jpg"
},

{
    title: "Insomnia/Sleeping Problems",
    key: "insomnia",
    image: "Images/homepage/yogaposefinder/insomnia.jpg"
},
        
                {
            title: "Back Pain",
            key: "back",
            image: "assets/posefinderpics/backpain.jpg"
        },

        {
            title: "Knee Pain",
            key: "knee",
            image: "assets/posefinderpics/kneepain.jpg"
        },

        {
            title: "Obesity/Weight Loss",
            key: "obesity",
            image: "assets/posefinderpics/obesity.jpg"
        },

        {
            title: "Sciatica Pain",
            key: "sciatica",
            image: "assets/posefinderpics/sciatica.jpg"
        },

        {
            title: "High/Low BP",
            key: "bp",
            image: "assets/posefinderpics/bp.jpg"
        },

        {
            title: "Diabetes/Sugar",
            key: "diabetes",
            image: "assets/posefinderpics/diabetes.jpg"
        },

        {
            title: "Uric Acid",
            key: "uricacid",
            image: "assets/posefinderpics/uricacid.jpg"
        },

        {
            title: "Depression",
            key: "depression",
            image: "assets/posefinderpics/depression.jpg"
        },

        {
            title: "Stress and Anxiety",
            key: "anxiety",
            image: "assets/posefinderpics/anxiety.jpg"
        },

        {
            title: "Heart Problems",
            key: "heart",
            image: "assets/posefinderpics/heart.jpg"
        },

        {
            title: "Indigestion /Constipation",
            key: "constipation",
            image: "assets/posefinderpics/constipation.jpg"
        },

        {
            title: "Insomnia/Sleeping Problems",
            key: "insomnia",
            image: "assets/posefinderpics/insomnia.jpg"
        },
        
        {
            title: "Back Pain",
            key: "back",
            image: "assets/posefinderpics/backpain.jpg"
        },

        {
            title: "Knee Pain",
            key: "knee",
            image: "assets/posefinderpics/kneepain.jpg"
        },

        {
            title: "Obesity/Weight Loss",
            key: "obesity",
            image: "assets/posefinderpics/obesity.jpg"
        },

        {
            title: "Sciatica Pain",
            key: "sciatica",
            image: "assets/posefinderpics/sciatica.jpg"
        },

        {
            title: "High/Low BP",
            key: "bp",
            image: "assets/posefinderpics/bp.jpg"
        },

        {
            title: "Diabetes/Sugar",
            key: "diabetes",
            image: "assets/posefinderpics/diabetes.jpg"
        },

        {
            title: "Uric Acid",
            key: "uricacid",
            image: "assets/posefinderpics/uricacid.jpg"
        },

        {
            title: "Depression",
            key: "depression",
            image: "assets/posefinderpics/depression.jpg"
        },

        {
            title: "Stress and Anxiety",
            key: "anxiety",
            image: "assets/posefinderpics/anxiety.jpg"
        },

        {
            title: "Heart Problems",
            key: "heart",
            image: "assets/posefinderpics/heart.jpg"
        },

        {
            title: "Indigestion /Constipation",
            key: "constipation",
            image: "assets/posefinderpics/constipation.jpg"
        },

        {
            title: "Insomnia/Sleeping Problems",
            key: "insomnia",
            image: "assets/posefinderpics/insomnia.jpg"
        },
        
         {
            title: "Back Pain",
            key: "back",
            image: "assets/posefinderpics/backpain.jpg"
        },

        {
            title: "Knee Pain",
            key: "knee",
            image: "assets/posefinderpics/kneepain.jpg"
        },

        {
            title: "Obesity/Weight Loss",
            key: "obesity",
            image: "assets/posefinderpics/obesity.jpg"
        },

        {
            title: "Sciatica Pain",
            key: "sciatica",
            image: "assets/posefinderpics/sciatica.jpg"
        },

        {
            title: "High/Low BP",
            key: "bp",
            image: "assets/posefinderpics/bp.jpg"
        },

        {
            title: "Diabetes/Sugar",
            key: "diabetes",
            image: "assets/posefinderpics/diabetes.jpg"
        },

        {
            title: "Uric Acid",
            key: "uricacid",
            image: "assets/posefinderpics/uricacid.jpg"
        },

        {
            title: "Depression",
            key: "depression",
            image: "assets/posefinderpics/depression.jpg"
        },

        {
            title: "Stress and Anxiety",
            key: "anxiety",
            image: "assets/posefinderpics/anxiety.jpg"
        },

        {
            title: "Heart Problems",
            key: "heart",
            image: "assets/posefinderpics/heart.jpg"
        },

        {
            title: "Indigestion /Constipation",
            key: "constipation",
            image: "assets/posefinderpics/constipation.jpg"
        },

        {
            title: "Insomnia/Sleeping Problems",
            key: "insomnia",
            image: "assets/posefinderpics/insomnia.jpg"
        }       

    ];

    const cardsPerPage = 8;
    let currentPage = 1;

    function renderProblems() {
        const grid = document.getElementById("problemGrid");

        if (!grid) return;

        grid.innerHTML = "";

        const start = (currentPage - 1) * cardsPerPage;
        const end = start + cardsPerPage;
        const visibleProblems = problems.slice(start, end);

        visibleProblems.forEach(problem => {

            const card = document.createElement("div");
            card.className = "problem-card";

            card.innerHTML = `
                <img src="${problem.image}" alt="${problem.title}">
                <span>${problem.title}</span>
            `;

            card.addEventListener("click", () => showPoses(problem.key));

            grid.appendChild(card);

        });

        renderPagination();
    }

    function renderPagination() {

    const pagination = document.getElementById("posepagination");

    if (!pagination) return;

    pagination.innerHTML = "";

    const totalPages = Math.ceil(problems.length / cardsPerPage);

    // Prev Button
    const prevBtn = document.createElement("button");
    prevBtn.className = "page-btn nav-btn";
    prevBtn.innerText = "Prev";
    prevBtn.disabled = currentPage === 1;

    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            changePage(currentPage - 1);
        }
    });

    pagination.appendChild(prevBtn);

    // Page Numbers

function createPageButton(page) {

    const btn = document.createElement("button");

    btn.className =
        `page-btn ${page === currentPage ? "active" : ""}`;

    btn.innerText = page;

    btn.addEventListener("click", () => changePage(page));

    pagination.appendChild(btn);
}

function createDots() {

    const dots = document.createElement("span");

    dots.className = "pagination-dots";

    dots.innerText = "...";

    pagination.appendChild(dots);
}

if (totalPages <= 5) {

    for (let i = 1; i <= totalPages; i++) {
        createPageButton(i);
    }

} else {

    createPageButton(1);

    if (currentPage > 3) {
        createDots();
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
        createPageButton(i);
    }

    if (currentPage < totalPages - 2) {
        createDots();
    }

    createPageButton(totalPages);
}

    // Next Button

    const nextBtn = document.createElement("button");
    nextBtn.className = "page-btn nav-btn";
    nextBtn.innerText = "Next";
    nextBtn.disabled = currentPage === totalPages;

    nextBtn.addEventListener("click", () => {
        if (currentPage < totalPages) {
            changePage(currentPage + 1);
        }
    });

    pagination.appendChild(nextBtn);
}

    function changePage(page) {
        currentPage = page;
        renderProblems();
    }

    function showPoses(problemKey) {

        const grid = document.getElementById("problemGrid");
        const pagination = document.getElementById("posepagination");
        const container = document.getElementById("posesContainer");

        if (!container) return;

        if (grid) grid.style.display = "none";
        if (pagination) pagination.style.display = "none";

        container.innerHTML = "";

        const poses = yogaData[problemKey] || [];

let posesHTML = `
<div class="return-button" id="poseReturnBtn">

<svg class="return-arrow"
     viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-linecap="round"
     stroke-linejoin="round">

    <path d="M9 7L4 12L9 17"/>
    <path d="M20 20H10C6.5 20 4 17.5 4 14V12"/>
</svg>

<span>Return</span>

</div>
`;

poses.forEach(item => {

    posesHTML += `
        <div class="pose-list-item">
            <img src="${item.image}" alt="${item.pose}">
            <div class="pose-info">
                <h3>${item.pose}</h3>

                <p class="pose-subtext">
                    ${item.description || ""}
                </p>

            </div>
        </div>
    `;
});

        container.innerHTML = posesHTML;

        const returnBtn = document.getElementById("poseReturnBtn");

        if (returnBtn) {
            returnBtn.addEventListener("click", goBack);
        }
    }

    function goBack() {

        const grid = document.getElementById("problemGrid");
        const pagination = document.getElementById("posepagination");
        const container = document.getElementById("posesContainer");

        if (grid) grid.style.display = "grid";
        if (pagination) pagination.style.display = "flex";
        if (container) container.innerHTML = "";
    }

    document.addEventListener("DOMContentLoaded", renderProblems);

})();