const CARD_DATA = [
    {
        free: "Free Plan",
        image1: "assets/images/png/plan-box.png",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited: "Unlimited Bandwitch",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited2: "Encrypted Connection",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited3: "No Traffic Logs",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited4: "Works on All Devices",
        purchase: "Free",
        month: ""

    },

    {
        free: "Free Plan",
        image1: "assets/images/png/plan-box.png",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited: "Unlimited Bandwitch",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited2: "Encrypted Connection",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited3: "No Traffic Logs",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited4: "Works on All Devices",
        purchase: "$9",
        month: " / mo"
    },

    {
        free: "Free Plan",
        image1: "assets/images/png/plan-box.png",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited: "Unlimited Bandwitch",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited2: "Encrypted Connection",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited3: "No Traffic Logs",
        planimage: "assets/images/svg/plan-check.svg",
        unlimited4: "Works on All Devices",
        purchase: "$9",
        month: "/ mo"
    },

];



const ALL_DATA = CARD_DATA.map((item) =>
    `  
        <div class="card-parent d-flex ">
            <div class="card3 w-100 ">
                <div class="image-parent d-flex align-items-center justify-content-center">
                    <img width="144.9" height="165.37" class="plan-box " src="${item.image1}"
                        alt="plan-box">
                </div>
                <h4 class="free fw-medium">${item.free}</h4>
                <div class="plan-parent d-flex align-items-center">
                    <img width="24" height="24" class="plan-check" src="${item.planimage}"
                        alt="plan-check">
                    <p class="unlimited fw-normal mb-0">${item.unlimited}</p>
                </div>
                <div class="plan-parent d-flex align-items-center">
                    <img width="24" height="24" class="plan-check" src=" ${item.planimage}"
                        alt="plan-check">
                    <p class="unlimited fw-normal mb-0">${item.unlimited2}</p>
                </div>
                <div class="plan-parent d-flex align-items-center">
                    <img width="24" height="24" class="plan-check" src="${item.planimage}"
                        alt="plan-check">
                    <p class="unlimited fw-normal mb-0">${item.unlimited3}</p>
                </div>
                <div class="plan-parent d-flex align-items-center">
                    <img width="24" height="24" class="plan-check" src="${item.planimage}"
                        alt="plan-check">
                    <p class="unlimited fw-normal mb-0">${item.unlimited4}</p>
                </div>
                <div class="monthly d-flex align-items-center justify-content-center">
                  <h3 class="purchase fw-medium mb-0">${item.purchase}</h3>
                  <h3 class="month fw-normal mb-0">${item.month}</h3>
                </div>
                <button class="select-btn mb-0 fw-bold text-danger">Select</button>
            </div>
        </div>

`
).join("")

document.getElementById("card3").innerHTML = ALL_DATA