input.onPinPressed(TouchPin.P0, function () {
    if (input.soundLevel() < 76) {
        basic.showIcon(IconNames.Sad)
    } else if (input.soundLevel() >= 156) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showLeds(`
            . . . . .
            . # . # .
            . . . . .
            # # # # #
            . . . . .
            `)
    }
})
input.onButtonPressed(Button.A, function () {
    a_variable += -1
    basic.showNumber(a_variable)
})
input.onButtonPressed(Button.AB, function () {
    if (a_variable > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
input.onButtonPressed(Button.B, function () {
    a_variable = 6
})
input.onGesture(Gesture.Shake, function () {
    if (input.lightLevel() < 76) {
        basic.showLeds(`
            # # # # #
            # . . . #
            # . . . #
            # . . . #
            # # # # #
            `)
    } else if (input.lightLevel() >= 156) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else {
        basic.showLeds(`
            . . . . .
            . # # # .
            . # . # .
            . # # # .
            . . . . .
            `)
    }
})
let a_variable = 0
a_variable = 6
basic.showNumber(a_variable)
