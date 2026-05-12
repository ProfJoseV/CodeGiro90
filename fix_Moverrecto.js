const fs = require('fs');

const data = JSON.parse(fs.readFileSync('orig_scratch/project.json'));
const blocks = data.targets[1].blocks;

// Moverrecto definition
// 1. the correct variable assignment for `corrección`: 0 - yaw
// Wait, the user has `corrección = 0 - yaw`. The problem is startDualSpeed is not correcting.
// In orig, LEFT motor input is `corrección * FuerzaMáxima`, which isn't what the blocks read in my script...

// Let me use my parser script on the original file
