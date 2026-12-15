# A Quiet Evening

**Jessica Constantino's portfolio, set in a room at sunset.**

🔗 **Live:** https://jconstmateus.github.io/a-quiet-evening-portfolio/

You arrive at a closed door. Click it, walk in and take a seat at the desk.
From there, look around the room: each object on the desk and shelves holds one of my projects.

Built with Three.js (r160) as part of the Computer Graphics course at Universidade Aberta (2026).

> **Note:** this is a small academic project, made for a university course.
> The code and its comments are still in Portuguese; translating them to English is a work in progress.

## Controls

| Action | What happens |
|---|---|
| Click the door | The door opens and you walk in to the desk |
| Move the mouse | Look around the room |
| Click an object | The camera moves closer and a panel opens with the project |
| `Esc` or `×` | Close the panel |
| Click the dog | The dog reacts |
| Click the radio | Music on / off |

## What's in the room

- **Polaroids**: About me
- **Laptop**: Study Buddy
- **Old CRT monitor**: Streamflix and Rectangle World (my first C projects)
- **Piggy bank**: EuroLens
- **Sushi**: SushiLab
- **Chess board**: Chess-Drone AI

## Under the hood

- Low sun as a `DirectionalLight` shining through the window, with a tuned shadow box
- Sunset sky as a gradient shader behind low poly mountains
- Lava lamp with animated bubbles and its own point light
- Camera states: at the door → walking in → seated → focused on an object
- Project videos playing inside the 3D screens (`VideoTexture`)
- Animated dog with cross-faded animations (`AnimationMixer`)

## Run locally

The page loads ES modules and 3D models, so it needs a local server (opening `index.html` directly won't work):

    python -m http.server 8000

then open http://localhost:8000. Any modern browser with WebGL (Chrome, Edge, Firefox).

## Credits

3D models, icons, music and fonts by other authors are listed in [CREDITS.md](CREDITS.md).