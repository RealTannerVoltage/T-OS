let usernames: string[] = []
let menuUsers: miniMenu.MenuItem[] = []
let userID: number;
let currentUsername = usernames[userID]
let userMenu: miniMenu.MenuSprite;
let bootMenu: miniMenu.MenuSprite;
let recoveryMenu: miniMenu.MenuSprite;
function oobe() {
    game.splash("Welcome to T-OS!")
    usernames[0] = game.askForString("What's your name?")
    blockSettings.writeStringArray("usernames", usernames)
    menuUsers.push(miniMenu.createMenuItem(usernames[0],assets.image`userIcon`))
    userSelect()
}
function panic(message: string) {
    spriteutils.setConsoleOverlay(true)
    console.log(`An error has occurred. Please report it to the developer.\n\n----\n${message}\n----\n\nPress any button to restart, as the error could not be recovered without one.`)
    controller.pauseUntilAnyButtonIsPressed()
    game.reset()
}
function recoveryMode () {
    recoveryMenu = miniMenu.createMenu(
        miniMenu.createMenuItem("Reset T-OS"), // Reset T-OS
        miniMenu.createMenuItem("Reboot") // Delete User Data
    ) as miniMenu.MenuSprite
    recoveryMenu.setTitle("Recovery Mode")
    miniMenu.setStyleProperty(recoveryMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 15)
    miniMenu.setStyleProperty(recoveryMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Foreground, 1)
    miniMenu.setStyleProperty(recoveryMenu, miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Foreground, 2)
    miniMenu.setStyleProperty(recoveryMenu, miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Padding, 4)
    miniMenu.setStyleProperty(recoveryMenu, miniMenu.StyleKind.Title, miniMenu.StyleProperty.Padding, 4)
    recoveryMenu.setDimensions(screen.width, screen.height)
    recoveryMenu.top = 0
    recoveryMenu.left = 0
    recoveryMenu.onButtonPressed(miniMenu.Button.A, function (item, selectedIndex) {
        recoveryMenu.close()
        if (item == "Reset T-OS") {
            if (game.ask("Are you sure you want to delete your data?")){
                if (game.ask("Are you really sure?","There is ABSOLUTELY NO UNDO")){
                    blockSettings.clear()
                    game.reset()
                }
            }
        } else if (item == "Reboot") {
            game.reset()
        } else {
            panic("How did you get here? I likely forgot to code that part. Please report this.")
        }
    })
}
function userSelect () {
    userMenu = miniMenu.createMenuFromArray(menuUsers) as miniMenu.MenuSprite
}
function startOS () {
    music.play(music.stringPlayable("C D E F G A B C5 ", 6000), music.PlaybackMode.UntilDone)
    scene.setBackgroundImage(assets.image`wallpaper1`)
    if (blockSettings.exists("usernames")) {
        usernames = blockSettings.readStringArray("usernames")
        menuUsers.push(miniMenu.createMenuItem(usernames[0], assets.image`userIcon`))
        userSelect()
    } else {
        oobe()
    }
}
bootMenu = miniMenu.createMenu(
    miniMenu.createMenuItem("Start T-OS", assets.image`startIcon`), // Start T-OS
    miniMenu.createMenuItem("Recovery Mode", assets.image`recoveryIcon`) // Recovery Mode
) as miniMenu.MenuSprite
bootMenu.setTitle("T-OS Boot Menu")
miniMenu.setStyleProperty(bootMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 15)
miniMenu.setStyleProperty(bootMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Foreground, 1)
miniMenu.setStyleProperty(bootMenu, miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Foreground, 2)
miniMenu.setStyleProperty(bootMenu, miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Padding, 4)
miniMenu.setStyleProperty(bootMenu, miniMenu.StyleKind.Title, miniMenu.StyleProperty.Padding, 4)
bootMenu.setDimensions(screen.width, screen.height)
bootMenu.top = 0
bootMenu.left = 0
bootMenu.onButtonPressed(miniMenu.Button.A, function (item, selectedIndex) {
    bootMenu.close()
    if (item == "Start T-OS") {
        startOS()
    } else if (item == "Recovery Mode") {
        recoveryMode()
    }
})
