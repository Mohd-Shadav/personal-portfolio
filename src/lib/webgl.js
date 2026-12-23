// Decide once whether this device should get the 3D scene or the still image.
export function canRender3D() {
  if (navigator.connection?.saveData) return false
  if (navigator.deviceMemory && navigator.deviceMemory < 2) return false
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}
