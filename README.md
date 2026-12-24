# Sir Clonk 3D

Created by **Adisorn Saovadee**

**[Play the game](https://saovadee.github.io/Sir-Clonk-3D/)** in your browser, on a computer or a phone.

![Sir Clonk throws a storm of golden swords at Queen Victoria Sponge, a living birthday cake](docs/screenshot.jpg)

Somebody stole lunch. Sir Clonk, a very small knight with a very big moustache, throws swords at everybody who might have it.

A cute top-view shooter in the spirit of the MSX arcade games of 1986. It runs in the browser, with nothing to install.

## What is in it

- Nine stages, from a sunny road to the Royal Banquet: a night forest, a run from a herd of bats, a cavern, the North Pole, breaking ice, a frozen dungeon and a very busy kitchen
- Big silly bosses, such as Hugo Brrr, Ludwig van Bonehoven, Chef Cordon Bleurgh and Queen Victoria Sponge
- Cut scenes, and a disco at the end
- Swords that grow from a single one to a sword storm, brought by flying golden chests
- Four spells paid for with coins: thunder, tornado, ghost army and breath of fire
- Three levels: Baby, Normal and Expert. Expert means it
- Its own music and sound effects

You get three continues. Four clover leaves make one more.

## Controls

| | Keyboard |
|---|---|
| Walk | Arrows or WASD |
| Throw swords | Hold Space |
| Roll and dodge | X |
| Magic | C |
| Pause | P |

There is also support for a gamepad and for touch screens.

## Full screen on a phone

**iPhone:** open the game in Safari, tap Share, then *Add to Home Screen* (it can be under *More*), then *Add*. Start the game from its new icon.

**Android:** open the game in Chrome, tap the three dots, then *Add to Home screen* or *Install app*. In the browser, the game also goes full screen when you press Start.

Hold the phone sideways.

## Run it on your own computer

Download the files, open a terminal in the folder and start a small web server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You need to be online, because three.js and the fonts come from the web.

## How it is made

JavaScript and [three.js](https://threejs.org), without a game engine. The models, the music and the sounds were all made with code. 100% coded by Claude Opus 5.6.
