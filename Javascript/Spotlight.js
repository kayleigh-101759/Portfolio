const Items = document.querySelectorAll('.Spotlight');

let ticking = false;

function UpdateFocus() {
    const ScreenCenter = window.innerHeight / 2;

    let ClosestItem = null;
    let ClosestDistance = Infinity;

    Items.forEach(Item => {
        const Rect = Item.getBoundingClientRect();

        if (Rect.bottom < 0 || Rect.top > window.innerHeight) return;

        const ItemCenter = Rect.top + Rect.height / 2;
        const Distance = Math.abs(ScreenCenter - ItemCenter);

        if (Distance < ClosestDistance) {
            ClosestDistance = Distance;
            ClosestItem = Item;
        }
    });

    Items.forEach(Item => {
        Item.classList.toggle('active', Item === ClosestItem);
    });

    ticking = false;
}

function RequestUpdate() {
    if (!ticking) {
        requestAnimationFrame(UpdateFocus);
        ticking = true;
    }
}

window.addEventListener('scroll', RequestUpdate);
window.addEventListener('resize', RequestUpdate);

UpdateFocus();
