import { ref } from 'vue'

// The project open in the large preview (MockViewer, rendered once by HomeView), by its
// slug. The hero thumbnails and the project cards set it; closing the preview clears it.
export const viewing = ref(null)
