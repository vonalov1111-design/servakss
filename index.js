// RageMP автоматически предоставляет mp объект

// Базовые обработчики событий
mp.events.add("playerJoin", (player) => {
    console.log(`[SERVER] ${player.name} присоединился к серверу`);
    player.outputChatBox("Добро пожаловать на Servaks RP Server!");
    player.spawn(new mp.Vector3(0, 0, 72));
    player.dimension = 0;
});

mp.events.add("playerChat", (player, message) => {
    console.log(`[CHAT] ${player.name}: ${message}`);
    mp.players.broadcast(`!{#FFFFFF}${player.name}: ${message}`);
});

mp.events.add("playerDeath", (player, reason, killer) => {
    if (killer) {
        mp.players.broadcast(`!{#FF0000}${player.name} был убит игроком ${killer.name}`);
    } else {
        mp.players.broadcast(`!{#FF0000}${player.name} умер`);
    }
});

mp.events.add("playerQuit", (player, exitType, reason) => {
    console.log(`[SERVER] ${player.name} покинул сервер (${exitType}: ${reason})`);
});

// Команды
mp.events.addCommand("pos", (player) => {
    const pos = player.position;
    player.outputChatBox(`Ваша позиция: X:${pos.x.toFixed(2)} Y:${pos.y.toFixed(2)} Z:${pos.z.toFixed(2)}`);
});

mp.events.addCommand("hp", (player) => {
    player.health = 100;
    player.outputChatBox("Здоровье восстановлено!");
});

mp.events.addCommand("veh", (player, fullText, vehicleName) => {
    if (!vehicleName) {
        player.outputChatBox("Использование: /veh [название_транспорта]");
        return;
    }
    
    const pos = player.position;
    const heading = player.heading;
    const vehicle = mp.vehicles.new(mp.joaat(vehicleName), new mp.Vector3(pos.x + 2, pos.y, pos.z), {
        heading: heading
    });
    
    player.outputChatBox(`Транспорт ${vehicleName} создан!`);
});

console.log("[SERVER] Servaks RP Server запущен!");
