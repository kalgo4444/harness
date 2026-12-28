# Structure

- Non-component, non-hook files: kebab-case with a kind suffix
  (`scene.constant.ts`, `camera.util.ts`, `scene.type.ts`).
- Keep a file under about 150 lines. Do not split into tiny files: a helper
  used by one file stays in that file.
- Put code by reach: one file stays in place, one feature goes in its own
  folder, several features go in the shared folder.
- New components go into the matching group folder. Create a new group folder
  when none fits.