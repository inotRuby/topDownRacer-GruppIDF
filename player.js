class Player {
    constructor(x = 300, y = 200, width = 40, height = 20, speed = 3, color = "#e63946") {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.color = color;
        this.angle = 0;
        this.fart = 0;
    }

    hanteraStyrning(keyLista) {
        if (keyLista["ArrowUp"] || keyLista["w"] || keyLista["W"]) this.fart += 0.2;
        if (keyLista["ArrowDown"] || keyLista["s"] || keyLista["S"]) this.fart -= 0.2;

        // Only turn while moving.
        if (Math.abs(this.fart) > 0.1) {
            if (keyLista["ArrowLeft"] || keyLista["a"] || keyLista["A"]) this.angle -= 0.05;
            if (keyLista["ArrowRight"] || keyLista["d"] || keyLista["D"]) this.angle += 0.05;
        }
    }

    uppdatera() {
        this.fart *= 0.96;
        this.fart = Math.max(-this.speed, Math.min(this.speed, this.fart));
        this.x += Math.cos(this.angle) * this.fart;
        this.y += Math.sin(this.angle) * this.fart;
    }

    kollision() {
        // här ska kollisionshantering ske
        // tänk på att vi inte jobbar med en cirkulär hitbox utan en fyrkantig hitbox
    }

    rita(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        ctx.restore();
    }
}
