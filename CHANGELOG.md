# Changelog

## [Unreleased]

- Pin Gamekit and its hosted TSX fixtures to the final published Ziran, Kryon and Apps graph. The fixture game and editor share localized Text and Button composition and exercise their native scoring state through pointer input.

- Move the shared Gamekit package to Kryon Labs on Gitea and GitHub.
- Pack add-ons for Ziran's one-format ZX: an add-on imports its game's modules and its bundle carries that code. The `shared_code` and `library_entries` fields of `apps.json` are removed.
- Game standard, supervised game host with a shared player profile, and `ziran tool gamekit pack` to pack a game into its own portable app.
- Packed games can import the generated `translations` module and modules their asset preparation writes.
