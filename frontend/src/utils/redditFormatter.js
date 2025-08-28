export function formatBuildForReddit(build) {
  const title = `[Build] ${build.name} - My latest mechanical keyboard build`;

  // Helper function to format component values consistently with build detail screen
  const formatComponentValue = (customValue, catalogItem, partOfKit) => {
    // Scenario A: Part of kit
    if (partOfKit) {
      return 'Part of the kit';
    }

    // Scenario B: Catalog item (show as "[brand] name")
    if (catalogItem?.brand && catalogItem?.name) {
      return `[${catalogItem.brand}] ${catalogItem.name}`;
    }

    // Scenario C: Custom string or N/A
    if (customValue && customValue.trim()) {
      return customValue;
    }

    return 'Not specified';
  };

  // Format tags as comma-separated words
  const formatTags = (tags) => {
    if (!tags || !Array.isArray(tags) || tags.length === 0) {
      return '';
    }

    const tagList = tags.join(', ');
    return `\n\n**Tags:** ${tagList}`;
  };

  const markdown = `# ${build.name}\n\n` +
    `Just finished this build and wanted to share with the community! Here are the specs:\n\n` +
    `| | |\n|---|---|\n` +
    `| **Case / Kit** | ${formatComponentValue(build.customCase, build.case, false)} |\n` +
    `| **PCB** | ${formatComponentValue(build.customPcb, build.pcb, build.pcbPartOfKit)} |\n` +
    `| **Plate** | ${formatComponentValue(build.customPlate, build.plate, build.platePartOfKit)} |\n` +
    `| **Switches** | ${formatComponentValue(build.customSwitches, build.switches, build.switchesPartOfKit)} |\n` +
    `| **Keycaps** | ${formatComponentValue(build.customKeycaps, build.keycaps, build.keycapsPartOfKit)} |\n` +
    `| **Stabilizers** | ${formatComponentValue(build.customStabilizers, build.stabilizers, build.stabilizersPartOfKit)} |\n` +
    `| **Mods/Notes** | ${build.description || 'Stock build'} |\n\n` +
    `---\n` +
    formatTags(build.tags) +
    `\n\n*Documented and shared with Keebuilder - the mechanical keyboard companion app.*`;

  return { title, markdown };
} 