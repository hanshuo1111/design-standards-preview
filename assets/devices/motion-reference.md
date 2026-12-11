# Device switch motion — Mirror Hall reference

Reference: user-provided mirror-hall.mp4, duration 3.267 seconds. Inspected 16 extracted frames.

The reference arranges panels on a shallow 3D arc, with nearer central panels, rotated and receding side panels, and floor reflections.

Adaptation: keep the current single-device layout at rest. During switching, move the old device to the side and backwards, rotate it 66 degrees and fade out over 850ms. Move the new device from the opposite side/depth to the center over 1000ms. Show mirrored, vertically fading reflections only during the transition. Direction follows the four device selectors.

Retain cancellation for rapid switches, no animation for repeated selection, and reduced-motion support. Reflection masks and transition alpha follow the explicit visual reference and are scoped to this motion effect; ordinary UI colors remain unchanged.
