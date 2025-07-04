export function formatBuildForReddit(build) {
  const title = `[Build] ${build.title} - My latest mechanical keyboard build`;
  
  const markdown = `# ${build.title}\n\n` +
    `Just finished this build and wanted to share with the community! Here are the specs:\n\n` +
    `| Component | Details |\n|---|---|\n` +
    `| **Case** | ${build.case || 'Not specified'} |\n` +
    `| **PCB** | ${build.pcb || 'Not specified'} |\n` +
    `| **Plate** | ${build.plate || 'Not specified'} |\n` +
    `| **Switches** | ${build.switches || 'Not specified'} |\n` +
    `| **Keycaps** | ${build.keycaps || 'Not specified'} |\n` +
    `| **Mods/Notes** | ${build.notes || 'Stock build'} |\n\n` +
    `---\n\n` +
    `*Built and documented with [BuildBoard](https://buildboard.app) - the mechanical keyboard build companion app*`;
    
  return { title, markdown };
} 