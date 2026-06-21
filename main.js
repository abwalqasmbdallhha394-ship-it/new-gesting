
//theme tiggle chage the color of page


const themeBtn = document.querySelector('.nav_theme-btn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme')
    if (document.body.classList.contains('dark-theme')) {
        themeBtn.innerHTML = `<i class="uil uil-sun"><i>`

        localStorage.setItem('currentTheme', 'dark-theme')
    } else {
        themeBtn.innerHTML = `<i class="uil uil-moon"><i>`

        localStorage.setItem('currentTheme', '')
    }
})


document.body.className = localStorage.getItem('currentTheme')
if (document.body.classList.contains('dark-theme')) {
    themeBtn.innerHTML = `<i class="uil uil-sun"><i>`

    localStorage.setItem('currentTheme', 'dark-theme')
} else {
    themeBtn.innerHTML = `<i class="uil uil-moon"><i>`

    localStorage.setItem('currentTheme', '')
}




const sidebar = document.querySelector('.sidebar')
const closeSidebarBtn = document.querySelector('.sidebar_cloce-btn')
const openSidebarBtn = document.querySelector('.nav_menu-btn')


openSidebarBtn.addEventListener('click', () => {
    sidebar.style.display = 'flex';
})


closeSidebarBtn.addEventListener('click', () => {
    sidebar.style.display = 'none';
})




















// 1. Fixed typo: .getContext instead of .grtContext
const chart = document.querySelector("#chart").getContext("2d");

new Chart(chart, {
    type: 'line',
    data: {
        // 2. Fixed typo: "February" and added "December" to match your 12 data points
        labels: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        datasets: [
            {
                label: "BTC",
                data: [12322, 4355, 2456, 8788, 96574, 8976, 4564, 6757, 345, 666, 77676, 77744],
                borderColor: "red",
                borderWidth: 2,
            },
            {
                label: "ETH",
                data: [5646, 5756, 4675, 5768, 47585, 4759, 58696, 5786, 67686, 5769, 5786, 5567],
                borderColor: "blue",
                borderWidth: 2
            }
        ]
    },
    options: {
        // 3. Fixed casing: "responsive" must be lowercase
        responsive: true
    }
});
