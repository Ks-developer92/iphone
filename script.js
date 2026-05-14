
const img = document.querySelector('.left img');
const modelButtons = document.querySelectorAll('.model-btn');
const colorButtons = document.querySelectorAll('.color-btn');

modelButtons.forEach(btn => {
    btn.onclick = () => {

        modelButtons.forEach(el => el.classList.remove("active"));
        btn.classList.add("active");

        const model = btn.getAttribute('data-model');

        
        colorButtons.forEach(colorBtn => {
            if (colorBtn.classList.contains(`color-${model}`)) {
                colorBtn.style.display = "block"; 
            } else {
                colorBtn.style.display = "none"; 
            }
        });

        
        const firstColor = document.querySelector(`.color-${model}`);
        if (firstColor) {
            img.src = firstColor.dataset.img;
            colorButtons.forEach(el => el.classList.remove("active"));
            firstColor.classList.add("active");
        }
    }
});

colorButtons.forEach(btn => {
    btn.onclick = () => {
        colorButtons.forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
        img.src = btn.dataset.img;
    }
});