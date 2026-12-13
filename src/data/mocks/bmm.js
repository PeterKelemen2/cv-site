// Words shown in the BlackBox Mod Manager replica (BmmMock.vue), copied from its own English UI.
// The same on both language pages: the replica shows the app as it is. Listed in CONTENT.md.
export default {
  // the game combo: DisplayName in Core/Games/GameDefinition.cs
  game: 'Need for Speed Most Wanted',
  // the profile combo: DefaultProfileName in Core/Profiles/ProfileStore.cs
  profile: 'Default',
  // the tab headers in MainWindow.xaml
  tabs: ['Mod', 'Mod options', 'Loader', 'Conflicts', 'Log'],
  // the kind on a mod row: ModKindText.Describe in Core/Store/ModClassifier.cs
  kinds: { asi: 'ASI', binary: 'Binary' },
  // the amber note beside the buttons: PendingMessage in ViewModels/MainViewModel.cs
  pending: 'Changes not deployed yet.',
  // the buttons of the bottom bar in MainWindow.xaml
  cancel: 'Cancel',
  deploy: 'Deploy',
  revert: 'Revert to vanilla',
}
