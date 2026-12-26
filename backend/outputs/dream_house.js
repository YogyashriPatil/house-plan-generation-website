function drawHousePlan(ctx) {
    ctx.canvas.width = 800;
    ctx.canvas.height = 1000;

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const scale = 40;
    const wallThickness = 0.4 * scale;
    const internalWallThickness = 0.2 * scale;

    const roomColors = {
        living: 'rgba(255, 220, 180, 0.4)',
        kitchen: 'rgba(180, 255, 180, 0.4)',
        bedroom: 'rgba(180, 220, 255, 0.4)',
        bathroom: 'rgba(255, 180, 255, 0.4)',
        dining: 'rgba(255, 200, 200, 0.4)',
        balcony: 'rgba(220, 220, 220, 0.4)',
        stairs: 'rgba(255, 255, 180, 0.4)',
        utility: 'rgba(180, 255, 255, 0.4)'
    };

    function drawRoomShell(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, w, h);
    }

    function drawDoor(x, y, size, orientation, swing) {
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (orientation === 'h') {
            ctx.moveTo(x, y);
            ctx.lineTo(x + size, y);
            if (swing === 'right') {
                ctx.arc(x, y, size, 0, Math.PI / 2);
            } else {
                ctx.arc(x + size, y, size, Math.PI, Math.PI / 2, true);
            }
        } else {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + size);
            if (swing === 'right') {
                ctx.arc(x, y, size, Math.PI / 2, 0, true);
            } else {
                ctx.arc(x, y + size, size, Math.PI, Math.PI * 3 / 2, true);
            }
        }
        ctx.stroke();
    }

    function drawWindow(x, y, size, orientation) {
        ctx.strokeStyle = 'skyblue';
        ctx.lineWidth = 4;
        ctx.beginPath();
        if (orientation === 'h') {
            ctx.moveTo(x - size / 2, y);
            ctx.lineTo(x + size / 2, y);
            ctx.moveTo(x - size / 2, y - 2);
            ctx.lineTo(x + size / 2, y - 2);
            ctx.moveTo(x - size / 2, y + 2);
            ctx.lineTo(x + size / 2, y + 2);
        } else {
            ctx.moveTo(x, y - size / 2);
            ctx.lineTo(x, y + size / 2);
            ctx.moveTo(x - 2, y - size / 2);
            ctx.lineTo(x - 2, y + size / 2);
            ctx.moveTo(x + 2, y - size / 2);
            ctx.lineTo(x + 2, y + size / 2);
        }
        ctx.stroke();
    }

    function drawLabel(text, x, y, alignment = 'center') {
        ctx.fillStyle = 'black';
        ctx.font = `${scale * 0.5}px Arial`;
        ctx.textAlign = alignment;
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x, y);
    }

    function drawFurniture(x, y, w, h, type) {
        ctx.fillStyle = 'rgba(100, 100, 100, 0.6)';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;

        if (type === 'bed') {
            ctx.fillRect(x, y, w, h);
            ctx.strokeRect(x, y, w, h);
            ctx.fillStyle = 'rgba(150, 150, 150, 0.6)';
            ctx.fillRect(x, y + h * 0.7, w, h * 0.3);
        } else if (type === 'sofa') {
            ctx.fillRect(x, y, w, h);
            ctx.strokeRect(x, y, w, h);
            ctx.fillStyle = 'rgba(150, 150, 150, 0.6)';
            ctx.fillRect(x, y, w, h * 0.2);
        } else if (type === 'counter') {
            ctx.fillRect(x, y, w, h);
            ctx.strokeRect(x, y, w, h);
            ctx.beginPath();
            ctx.arc(x + w * 0.75, y + h * 0.5, w * 0.15, 0, Math.PI * 2);
            ctx.stroke();
        } else if (type === 'toilet') {
             ctx.fillRect(x, y, w, h * 0.6);
             ctx.fillRect(x, y + h * 0.6, w, h * 0.4);
             ctx.strokeRect(x, y, w, h);
        } else if (type === 'bath') {
             ctx.fillRect(x, y, w, h);
             ctx.strokeRect(x, y, w, h);
        } else if (type === 'washbasin') {
             ctx.beginPath();
             ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 3, 0, Math.PI * 2);
             ctx.fill();
             ctx.stroke();
        } else if (type === 'table') {
            ctx.fillRect(x, y, w, h);
            ctx.strokeRect(x, y, w, h);
        }
    }

    const floorPadding = 50;
    const floorHeight = (ctx.canvas.height - 3 * floorPadding) / 2;
    const floorWidth = ctx.canvas.width - 2 * floorPadding;

    const buildingWidthUnits = 9;
    const buildingHeightUnits = 6;
    const floorPlanWidthPx = buildingWidthUnits * scale;
    const floorPlanHeightPx = buildingHeightUnits * scale;

    const building_x_offset = floorPadding + (floorWidth - floorPlanWidthPx) / 2;

    const floor1_y_offset = floorPadding;
    ctx.strokeStyle = 'darkgrey';
    ctx.lineWidth = 2;
    ctx.strokeRect(floorPadding, floor1_y_offset, floorWidth, floorHeight);
    drawLabel("FLOOR 1 (Ground Floor)", floorPadding + floorWidth / 2, floor1_y_offset + 20);

    const building_y_offset_f1 = floor1_y_offset + floorPadding + 10;

    ctx.strokeStyle = 'black';
    ctx.lineWidth = wallThickness;
    ctx.strokeRect(building_x_offset, building_y_offset_f1, floorPlanWidthPx, floorPlanHeightPx);

    const livingW_units = 5;
    const livingH_units = 4;
    const livingX = building_x_offset + wallThickness / 2;
    const livingY = building_y_offset_f1 + wallThickness / 2;
    const livingW = livingW_units * scale - wallThickness / 2;
    const livingH = livingH_units * scale - wallThickness / 2;
    drawRoomShell(livingX, livingY, livingW, livingH, roomColors.living);
    drawLabel("LIVING", livingX + livingW / 2, livingY + livingH / 2);
    drawFurniture(livingX + livingW * 0.1, livingY + livingH * 0.1, livingW * 0.6, livingH * 0.4, 'sofa');

    const kitchenW_units = 4;
    const kitchenH_units = 3;
    const kitchenX = livingX + livingW + internalWallThickness;
    const kitchenY = livingY;
    const kitchenW = kitchenW_units * scale - wallThickness;
    const kitchenH = kitchenH_units * scale - wallThickness / 2;
    drawRoomShell(kitchenX, kitchenY, kitchenW, kitchenH, roomColors.kitchen);
    drawLabel("KITCHEN", kitchenX + kitchenW / 2, kitchenY + kitchenH / 2);
    drawFurniture(kitchenX + kitchenW * 0.1, kitchenY + kitchenH * 0.1, kitchenW * 0.8, kitchenH * 0.3, 'counter');

    const diningW_units = 4;
    const diningH_units = 3;
    const diningX = kitchenX;
    const diningY = kitchenY + kitchenH + internalWallThickness;
    const diningW = diningW_units * scale - wallThickness;
    const diningH = diningH_units * scale - internalWallThickness;
    drawRoomShell(diningX, diningY, diningW, diningH, roomColors.dining);
    drawLabel("DINING", diningX + diningW / 2, diningY + diningH / 2);
    drawFurniture(diningX + diningW * 0.2, diningY + diningH * 0.2, diningW * 0.6, diningH * 0.4, 'table');

    const bedroom1W_units = 5;
    const bedroom1H_units = 2;
    const bedroom1X = livingX;
    const bedroom1Y = livingY + livingH + internalWallThickness;
    const bedroom1W = bedroom1W_units * scale - wallThickness / 2;
    const bedroom1H = bedroom1H_units * scale - internalWallThickness;
    drawRoomShell(bedroom1X, bedroom1Y, bedroom1W, bedroom1H, roomColors.bedroom);
    drawLabel("BEDROOM 1", bedroom1X + bedroom1W / 2, bedroom1Y + bedroom1H / 2);
    drawFurniture(bedroom1X + bedroom1W * 0.1, bedroom1Y + bedroom1H * 0.1, bedroom1W * 0.5, bedroom1H * 0.6, 'bed');

    const bathroom1W_units = 2;
    const bathroom1H_units = 2;
    const bathroom1X = livingX + livingW + internalWallThickness;
    const bathroom1Y = bedroom1Y;
    const bathroom1W = bathroom1W_units * scale - internalWallThickness / 2;
    const bathroom1H = bathroom1H_units * scale - internalWallThickness;
    drawRoomShell(bathroom1X, bathroom1Y, bathroom1W, bathroom1H, roomColors.bathroom);
    drawLabel("BATH 1", bathroom1X + bathroom1W / 2, bathroom1Y + bathroom1H / 2);
    drawFurniture(bathroom1X + bathroom1W * 0.1, bathroom1Y + bathroom1H * 0.1, bathroom1W * 0.8, bathroom1H * 0.4, 'toilet');
    drawFurniture(bathroom1X + bathroom1W * 0.1, bathroom1Y + bathroom1H * 0.6, bathroom1W * 0.5, bathroom1H * 0.2, 'washbasin');

    const stairsW_units = 1;
    const stairsH_units = 2.5;
    const stairsX = livingX + livingW - stairsW_units * scale;
    const stairsY = livingY + livingH - stairsH_units * scale;
    drawRoomShell(stairsX, stairsY, stairsW_units * scale, stairsH_units * scale, roomColors.stairs);
    drawLabel("STAIRS UP", stairsX + stairsW_units * scale / 2, stairsY + stairsH_units * scale / 2);
    ctx.strokeStyle = 'grey';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(stairsX, stairsY + (i / 6) * stairsH_units * scale);
        ctx.lineTo(stairsX + stairsW_units * scale, stairsY + (i / 6) * stairsH_units * scale);
        ctx.stroke();
    }

    drawDoor(building_x_offset + wallThickness, livingY + livingH * 0.7, scale * 0.7, 'h', 'right');
    drawDoor(livingX + livingW - internalWallThickness / 2, kitchenY + kitchenH * 0.5 - scale * 0.35, scale * 0.7, 'v', 'right');
    drawDoor(bedroom1X + bedroom1W - internalWallThickness / 2, bedroom1Y + bedroom1H * 0.5 - scale * 0.35, scale * 0.7, 'v', 'right');
    drawDoor(bedroom1X + bedroom1W + internalWallThickness, bathroom1Y + bathroom1H * 0.5 - scale * 0.35, scale * 0.7, 'h', 'right');

    drawWindow(livingX + livingW * 0.5, livingY, scale * 2, 'h');
    drawWindow(kitchenX + kitchenW * 0.5, kitchenY, scale, 'h');
    drawWindow(bedroom1X, bedroom1Y + bedroom1H * 0.5, scale * 1.5, 'v');

    const floor2_y_offset = floor1_y_offset + floorHeight + floorPadding;
    ctx.strokeStyle = 'darkgrey';
    ctx.lineWidth = 2;
    ctx.strokeRect(floorPadding, floor2_y_offset, floorWidth, floorHeight);
    drawLabel("FLOOR 2 (First Floor)", floorPadding + floorWidth / 2, floor2_y_offset + 20);

    const building_y_offset_f2 = floor2_y_offset + floorPadding + 10;

    ctx.strokeStyle = 'black';
    ctx.lineWidth = wallThickness;
    ctx.strokeRect(building_x_offset, building_y_offset_f2, floorPlanWidthPx, floorPlanHeightPx);

    const landingX = stairsX;
    const landingY = building_y_offset_f2 + wallThickness / 2;
    const landingW = stairsW_units * scale;
    const landingH = stairsH_units * scale;
    drawRoomShell(landingX, landingY, landingW, landingH, roomColors.stairs);
    drawLabel("STAIRS DN", landingX + landingW / 2, landingY + landingH / 2);
    ctx.strokeStyle = 'grey';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(landingX, landingY + (1 - i / 6) * landingH);
        ctx.lineTo(landingX + landingW, landingY + (1 - i / 6) * landingH);
        ctx.stroke();
    }

    const masterBedroomW_units = 6;
    const masterBedroomH_units = 4;
    const masterBedroomX = building_x_offset + wallThickness / 2;
    const masterBedroomY = building_y_offset_f2 + wallThickness / 2;
    const masterBedroomW = masterBedroomW_units * scale - wallThickness / 2;
    const masterBedroomH = masterBedroomH_units * scale - wallThickness / 2;
    drawRoomShell(masterBedroomX, masterBedroomY, masterBedroomW, masterBedroomH, roomColors.bedroom);
    drawLabel("MASTER BEDROOM", masterBedroomX + masterBedroomW / 2, masterBedroomY + masterBedroomH / 2);
    drawFurniture(masterBedroomX + masterBedroomW * 0.1, masterBedroomY + masterBedroomH * 0.1, masterBedroomW * 0.7, masterBedroomH * 0.6, 'bed');

    const masterBathW_units = 3;
    const masterBathH_units = 2;
    const masterBathX = masterBedroomX + masterBedroomW + internalWallThickness;
    const masterBathY = masterBedroomY;
    const masterBathW = masterBathW_units * scale - wallThickness;
    const masterBathH = masterBathH_units * scale - internalWallThickness / 2;
    drawRoomShell(masterBathX, masterBathY, masterBathW, masterBathH, roomColors.bathroom);
    drawLabel("BATH 2", masterBathX + masterBathW / 2, masterBathY + masterBathH / 2);
    drawFurniture(masterBathX + masterBathW * 0.1, masterBathY + masterBathH * 0.1, masterBathW * 0.8, masterBathH * 0.4, 'toilet');
    drawFurniture(masterBathX + masterBathW * 0.1, masterBathY + masterBathH * 0.6, masterBathW * 0.5, masterBathH * 0.2, 'washbasin');

    const utilityW_units = 3;
    const utilityH_units = 4;
    const utilityX = masterBathX;
    const utilityY = masterBathY + masterBathH + internalWallThickness;
    const utilityW = utilityW_units * scale - wallThickness;
    const utilityH = utilityH_units * scale - internalWallThickness;
    drawRoomShell(utilityX, utilityY, utilityW, utilityH, roomColors.utility);
    drawLabel("UTILITY", utilityX + utilityW / 2, utilityY + utilityH / 2);

    const balconyW_units = 6;
    const balconyH_units = 2;
    const balconyX = masterBedroomX;
    const balconyY = masterBedroomY + masterBedroomH + internalWallThickness;
    const balconyW = balconyW_units * scale - wallThickness / 2;
    const balconyH = balconyH_units * scale - internalWallThickness;
    drawRoomShell(balconyX, balconyY, balconyW, balconyH, roomColors.balcony);
    drawLabel("BALCONY", balconyX + balconyW / 2, balconyY + balconyH / 2);
    ctx.strokeStyle = 'darkgrey';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(balconyX, balconyY + balconyH);
    ctx.lineTo(balconyX + balconyW, balconyY + balconyH);
    ctx.lineTo(balconyX + balconyW, balconyY);
    ctx.stroke();

    drawDoor(landingX + landingW, masterBedroomY + masterBedroomH * 0.5 - scale * 0.35, scale * 0.7, 'h', 'right');
    drawDoor(masterBedroomX + masterBedroomW + internalWallThickness, masterBathY + masterBathH * 0.5 - scale * 0.35, scale * 0.7, 'h', 'right');
    drawDoor(balconyX + balconyW * 0.5 - scale * 0.35, balconyY + balconyH, scale * 0.7, 'h', 'left');

    drawWindow(masterBedroomX + masterBedroomW * 0.5, masterBedroomY, scale * 2, 'h');
    drawWindow(utilityX + utilityW * 0.5, utilityY, scale * 1.5, 'h');
    drawWindow(balconyX, balconyY + balconyH * 0.5, scale * 1.5, 'v');
}