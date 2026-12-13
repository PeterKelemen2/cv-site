// Words shown in the Reframe replica (ReframeMock.vue), copied from Reframe's own English UI.
// The same on both language pages: the replica shows the app as it is. Listed in CONTENT.md.
export default {
  // app.json: the nav rail (views.workspace, views.queue); the queue view's title is views.queue
  workspace: 'Workspace',
  queue: 'Queue',
  // app.json: the first two editor tabs (tabs.summary, tabs.dimensions)
  summary: 'Summary',
  dimensions: 'Dimensions',
  // dimensions.json: the Crop section (sections.crop, crop.mode, crop.modes in order)
  crop: 'Crop',
  cropMode: 'Crop mode',
  cropModes: ['Automatic', 'Conservative', 'None', 'Manual'],
  // shell.json: the preview panel's title (preview.title)
  preview: 'Preview',
  // strip.json: the programme strip under the preview (title)
  programme: 'Programme',
  // shell.json: the status bar's add button for a season of 12 (queue.addEpisodes, n = 12)
  addEpisodes: 'Add 12 episodes to queue',
  // queue.json: the queue view's start button (controls.start)
  start: 'Start',
}
