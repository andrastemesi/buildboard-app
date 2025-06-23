export function formatBuildForReddit(build) {
  const title = `[Build] ${build.title} - My latest mechanical keyboard build`;
  
  const markdown = `# ${build.title}\n\n` +
    `Just finished this build and wanted to share with the community! Here are the specs:\n\n` +
    `| Component | Details |\n|---|---|\n` +
    `| **Case** | ${build.case} |\n` +
    `| **PCB** | ${build.pcb} |\n` +
    `| **Plate** | ${build.plate} |\n` +
    `| **Switches** | ${build.switches} |\n` +
    `| **Keycaps** | ${build.keycaps} |\n` +
    `| **Mods/Notes** | ${build.notes || 'Stock build'} |\n\n` +
    `---\n\n` +
    `*Built and documented with [BuildBoard](https://buildboard.app) - the mechanical keyboard build companion app*`;
    
  return { title, markdown };
} 