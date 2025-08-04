export function formatBuildForReddit(build) {
  const title = `[Build] ${build.name} - My latest mechanical keyboard build`;
  
  const markdown = `# ${build.name}\n\n` +
    `Just finished this build and wanted to share with the community! Here are the specs:\n\n` +
    `| Component | Details |\n|---|---|\n` +
    `| **Case** | ${build.customCase || build.case?.name || 'Not specified'} |\n` +
    `| **PCB** | ${build.customPcb || build.pcb?.name || 'Not specified'} |\n` +
    `| **Plate** | ${build.customPlate || build.plate?.name || 'Not specified'} |\n` +
    `| **Switches** | ${build.customSwitches || build.switches?.name || 'Not specified'} |\n` +
    `| **Keycaps** | ${build.customKeycaps || build.keycaps?.name || 'Not specified'} |\n` +
    `| **Mods/Notes** | ${build.description || 'Stock build'} |\n\n` +
    `---\n\n` +
    `*Built and documented with [BuildBoard](https://buildboard.app) - the mechanical keyboard build companion app*`;
    
  return { title, markdown };
} 