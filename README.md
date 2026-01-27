# ⚡ 3D Reaction Timer

A modern, interactive reaction time game built with Three.js and vanilla JavaScript. Test your reflexes with stunning 3D graphics and track your performance with real-time statistics.

## Features

- **Interactive 3D Graphics** - Dynamic shapes that change and animate based on game state
- **Real-time Feedback** - Immediate reaction time measurements with visual feedback
- **Performance Tracking** - Track attempts, average time, and best reaction time
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Keyboard Support** - Press spacebar to start or stop the game
- **Smooth Animations** - Fluid 60fps animations using requestAnimationFrame
- **Modern UI** - Clean, gradient-styled interface with glassmorphism effects

## How to Play

1. Click **Start Game** to begin (or press spacebar)
2. Watch the 3D shape as it starts in **orange** (waiting phase)
3. After a random delay (1-5 seconds), the shape turns **blue** and spins rapidly
4. Click **Stop** (or press spacebar) as quickly as possible when you see the color change
5. Your reaction time is displayed along with running statistics
6. **Warning:** Clicking before the color changes counts as a false start!

## Game States

- **Idle** (Gray) - Ready to start, slow rotation
- **Ready** (Green) - Game is initializing
- **Waiting** (Orange) - Waiting for the signal to react
- **React** (Blue) - Signal given, now react! Shape spins rapidly

## Technologies Used

- **Three.js** (r128) - 3D graphics rendering
- **HTML5 Canvas** - Hardware-accelerated graphics
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No frameworks, pure ES6+

## Project Structure

- `index.html` - Complete single-file application
  - Embedded CSS styling with responsive design
  - Three.js scene setup with custom lighting
  - Game state management system
  - Event handling and keyboard controls

## Key Components

### Three.js Setup
- **Scene** - 3D environment with dark background
- **Camera** - Perspective camera for immersive viewing
- **Renderer** - WebGL renderer with antialiasing and pixel ratio scaling
- **Lighting** - Ambient and point lights for dynamic illumination

### Game Shapes
Different 3D geometries represent different game states:
- Icosahedron - Idle and Ready states
- Octahedron - Waiting state
- Dodecahedron - React state

### Statistics Tracking
- **Attempts** - Total number of reaction tests completed
- **Average Time** - Mean reaction time across all attempts
- **Best Time** - Fastest reaction time achieved

## Browser Compatibility

- Modern browsers with WebGL support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers with hardware acceleration

## Performance Optimization

- Efficient geometry disposal and reuse
- Responsive canvas resizing
- Pixel ratio scaling for different display densities
- Optimized lighting setup for performance
- Cleanup on page unload to prevent memory leaks

## Installation & Usage

1. Clone or download this repository
2. Ensure `favicon.png` is in the root directory (optional)
3. Open `index.html` in a modern web browser
4. Start playing immediately - no build process required!

## Customization

You can easily customize the game by modifying:
- **Colors** - Change hex values in the CSS or material colors
- **Reaction Delay** - Adjust the 1-5 second range in the `startGame()` function
- **Shape Rotation Speed** - Modify the rotation increments in the `animate()` function
- **Lighting** - Adjust light positions and intensities
- **UI Colors** - All colors are defined in CSS variables and can be changed

## File Size

Single-file application (~25KB) with no dependencies except Three.js (loaded from CDN)

## License

This project is a portfolio project. Feel free to use it as inspiration for your own reaction time games!

## Future Enhancements

- Sound effects for game events
- Difficulty levels (harder time windows)
- Multiplayer comparison
- Local storage for persistent statistics
- Different game modes
- Leaderboard system

---

**Test your reflexes now!** ⚡
