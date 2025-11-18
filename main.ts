controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    coins += 1
    info.setScore(coins)
    music.jumpUp.play()
    game.showLongText("Du tjente 1 mønt!", DialogLayout.Center)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (coins > 0) {
        coins += 0 - 1
        info.setScore(coins)
        music.baDing.play()
        game.showLongText("" + "Du donerede 1 mønt til:\n" + outcomes[lastGoal], DialogLayout.Center)
    } else {
        music.buzzer.play()
        game.showLongText("Ingen mønter tilbage!", DialogLayout.Center)
    }
})
function shiftSlices () {
    slices.push(slices.shift())
    for (let j = 0; j <= slices.length - 1; j++) {
        slices[j].x = 40 + j * 22
    }
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!(spinning)) {
        spinRow()
    }
})
function spinRow () {
    spinning = true
    targetIndex = randint(0, outcomes.length - 1)
    lastGoal = targetIndex
    shiftsToTarget = (targetIndex - 2 + slices.length) % slices.length
    extraRotations = randint(3, 6) * slices.length
    totalShifts = shiftsToTarget + extraRotations
    delay = 50
    for (let k = 0; k <= totalShifts - 1; k++) {
        shiftSlices()
        music.playTone(randint(400, 800), music.beat(BeatFraction.Sixteenth))
        pause(delay)
        if (k > totalShifts * 0.7) {
            delay += 10
        }
    }
    spinning = false
    music.powerUp.play()
    game.showLongText(outcomes[lastGoal], DialogLayout.Center)
}
let delay = 0
let totalShifts = 0
let extraRotations = 0
let shiftsToTarget = 0
let targetIndex = 0
let spinning = false
let lastGoal = 0
let slices: Sprite[] = []
let s: Sprite = null
let outcomes: string[] = []
let coins = 0
coins = 10
let goalColors = [
2,
4,
7,
9,
10,
3,
11,
5,
8,
14,
12,
6,
1,
13,
15,
9,
7
]
outcomes = [
"Afskaf fattigdom",
"Stop sult",
"Sundhed og trivsel",
"Kvalitetsuddannelse",
"Ligestilling mellem kønnene",
"Rent vand og sanitet",
"Bæredygtig energi",
"Anstændige jobs og økonomisk vækst",
"Industri, innovation og infrastruktur",
"Mindre ulighed",
"Bæredygtige byer og lokalsamfund",
"Ansvarligt forbrug og produktion",
"Klimaindsats",
"Livet i havet",
"Livet på land",
"Fred, retfærdighed og stærke institutioner",
"Partnerskaber for handling"
]
for (let i = 0; i <= goalColors.length - 1; i++) {
    s = sprites.create(image.create(20, 20), SpriteKind.Player)
    s.image.fill(goalColors[i])
    s.setPosition(40 + i * 22, 70)
    slices.push(s)
}
let arrow = sprites.create(image.create(15, 15), SpriteKind.Player)
arrow.image.fill(15)
for (let x = 0; x <= 14; x++) {
    for (let y = 0; y <= 14; y++) {
        if (y <= 4 && x >= 7 - (4 - y) && x <= 7 + (4 - y)) {
            arrow.image.setPixel(x, y, 7)
        }
    }
}
arrow.setPosition(80, 50)
arrow.setFlag(SpriteFlag.StayInScreen, true)
info.setScore(coins)
game.showLongText("" + "Tryk A for at spinne!\n" + "Tryk B for at donere en mønt!\n" + "Tryk OP for at tjene 1 mønt!", DialogLayout.Center)
