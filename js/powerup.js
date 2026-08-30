class PowerUp {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.width = 25;
        this.height = 25;
        this.speed = gameSpeed;
        this.type = type; // 'shield' or 'coin'
        this.rotation = 0;
    }
    
    update() {
        this.y += this.speed;
        this.speed = gameSpeed;
        this.rotation += 0.1;
    }
    
    apply(player) {
        if (this.type === 'shield') {
            player.shield = true;
            player.shieldDuration = 300; // 5 seconds at 60fps
        } else if (this.type === 'coin') {
            coinsCollected += 10;
            score += 50;
        }
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation);
        
        if (this.type === 'shield') {
            this.drawShield(ctx);
        } else {
            this.drawCoin(ctx);
        }
        
        ctx.restore();
    }
    
    drawShield(ctx) {
        // Draw shield
        ctx.fillStyle = '#00ff00';
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw shield glow
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        
        // Draw shield symbol
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚔', 0, 0);
    }
    
    drawCoin(ctx) {
        // Draw coin
        ctx.fillStyle = '#ffff00';
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw coin border
        ctx.strokeStyle = '#ff9900';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.stroke();
        
        // Draw coin value
        ctx.fillStyle = '#ff9900';
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 1);
    }
}
