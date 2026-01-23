import "./style.css";
const content = document.body.querySelector("#content");
const homeBtn = document.body.querySelector("#home");
const menuBtn = document.body.querySelector("#menu");
const aboutBtn = document.body.querySelector("#about")

let home = [
    {
        welcome: "Welcome to Honduras Restaurant. Here, you can taste the special Honduran food. If you are looking for new experience with food, thie place iss for you!"
    }, {
        hours: [
            "Sunday: 8am - 8pm",
            "Monday: 6am - 6pm",
            "Tuesday: 6am - 6pm",
            "Wednesday: 6am - 6pm",
            "Thursday: 6am - 10pm",
            "Friday: 6am - 10pm",
            "Saturday: 8am - 10pm"
        ]
    }, {
        local: "Tegucigalpa - Francisco Morazán - Honduras"
    }
]

let menu = [
    {
        name: "Bistec de Pollo a la Plancha",
        description: "(with rice, beans, sweet plantains)",
        price: "$12.95",
        alt: "piciture of item"
    }, {
        name: "Fajitas de Pollo",
        description: "(with rice, beans, sweet plantains)",
        price: "$10.99",
        alt: "piciture of item"
    }, {
        name: "Camarones Enchilados ",
        description: "(with rice, beans. tostones, salad)",
        price: "$12.95",
        alt: "piciture of item"
    }, {
        name: "Masitas",
        description: "(Pork with rice, beans, tortilla)",
        price: "$9.99",
        alt: "piciture of item"
    }, {
        name: "Baleada Sencilla",
        description: "(beans, cream and cheese)",
        price: "$3.15",
        alt: "piciture of item"
    }, {
        name: "Baleada and Beans",
        description: "description of 6",
        price: "$4.15",
        alt: "piciture of item"
    }, {
        name: "Super Baleadas",
        description: "(beans, beef or chicken, avocado, cheese, cream, sausage)",
        price: "$8.15",
        alt: "piciture of item"
    }
]

let about = [
    {
        name: "Ramon",
        role: "Manager",
        number: "555-555-555",
        email: "ramon@email.com"
    }, {
        name: "Angel",
        role: "Chef",
        number: "444-444-444",
        email: "angel@email.com"
    }, {
        name: "Wilmer",
        role: "Waiter",
        number: "333-333-333",
        email: "wilmer@email.com"
    }
]

function clearPage() {
    if (content.firstChild !== null) {
        content.removeChild(content.firstChild);
    }
}


// Generate menu:
menuBtn.addEventListener("click", () => {
    clearPage();
    let menuPage = document.createElement("div");
    menuPage.className = "menu"
    let title = document.createElement("h1");
    title.innerText = "Menu";
    menuPage.appendChild(title)
    content.appendChild(menuPage);
    menu.forEach(element => {
        let elementDiv = document.createElement("div");
        elementDiv.style = "margin-top: 2em";
        let name_price = document.createElement("h3");
        name_price.textContent = element.name + " = " + element.price;
        let description = document.createElement("p");
        description.textContent = element.description;
        elementDiv.appendChild(name_price)
        elementDiv.appendChild(description);
        menuPage.appendChild(elementDiv);
    });
})

homeBtn.addEventListener("click", () => {
    clearPage();
    let homePage = document.createElement("div")
    homePage.className = "home"
    let homeTitle = document.createElement("h1");
    homeTitle.textContent = "Home"
    let welcome = document.createElement("p");
    welcome.textContent = home[0].welcome;
    let hoursTitle = document.createElement("h3")
    hoursTitle.textContent = "Hours";
    let localTitle = document.createElement("h3");
    localTitle.textContent = "Location";
    let local = document.createElement("p");
    local.textContent = home[2].local;

    homePage.appendChild(homeTitle)
    homePage.appendChild(welcome);
    homePage.appendChild(hoursTitle)

    home[1].hours.forEach(hour => {
        let hourText = document.createElement("p");
        hourText.textContent = hour;
        homePage.appendChild(hourText)
    })
    
    homePage.appendChild(localTitle);
    homePage.appendChild(local);

    content.appendChild(homePage);

})

aboutBtn.addEventListener("click", () => {
    clearPage();
    let employees = document.createElement("div");
    employees.style = "min-width: 60%"
    let aboutTitle = document.createElement("h1");
    aboutTitle.textContent = "About";
    employees.appendChild(aboutTitle);
    about.forEach(employee => {
        let employeeDiv = document.createElement("div");
        let employeeName = document.createElement("h3");
        employeeName.textContent = employee.name;
        let employeeRole = document.createElement("p");
        employeeRole.textContent = employee.role;
        let employeeNumber = document.createElement("p");
        employeeNumber.textContent = employee.number;
        let employeeEmail = document.createElement("p");
        employeeEmail.textContent = employee.email;

        employeeDiv.appendChild(employeeName);
        employeeDiv.appendChild(employeeRole);
        employeeDiv.appendChild(employeeNumber);
        employeeDiv.appendChild(employeeEmail);

        employees.appendChild(employeeDiv);
    })

    content.appendChild(employees);
})