let light_on = 0
input.onSound(DetectedSound.Loud, function () {
    light_on = 1
    if (light_on == 1) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    }
})
