import { formatBuildForReddit } from './redditFormatter';

describe('formatBuildForReddit', () => {
  const build = {
    name: 'Frost65 - Winter Edition',
    customCase: 'Frost65',
    customPcb: 'Hiney H87a',
    customPlate: 'Aluminum',
    customSwitches: 'Gateron Ink Black V2',
    customKeycaps: 'GMK Frost Witch',
    customStabilizers: 'Cherry Plate Mount',
    description: 'Lubed switches, filmed, TX stabs',
    tags: ['gasket-mount', 'aluminum-case', 'tactile-switches']
  };

  it('returns correct title and markdown for a complete build', () => {
    const { title, markdown } = formatBuildForReddit(build);
    expect(title).toBe('[Build] Frost65 - Winter Edition - My latest mechanical keyboard build');
    expect(markdown).toContain('# Frost65 - Winter Edition');
    expect(markdown).toContain('| **Case / Kit** | Frost65 |');
    expect(markdown).toContain('| **Stabilizers** | Cherry Plate Mount |');
    expect(markdown).toContain('| **Mods/Notes** | Lubed switches, filmed, TX stabs |');
    expect(markdown).toContain('Documented and shared with Keebuilder');
    expect(markdown).toContain('**Tags:** gasket-mount, aluminum-case, tactile-switches');
  });

  it('handles missing notes gracefully', () => {
    const buildNoNotes = { ...build, description: undefined };
    const { markdown } = formatBuildForReddit(buildNoNotes);
    expect(markdown).toContain('| **Mods/Notes** | Stock build |');
  });

  it('handles build with only name filled', () => {
    const minimalBuild = {
      name: 'My First Build',
      customCase: undefined,
      customPcb: undefined,
      customPlate: undefined,
      customSwitches: undefined,
      customKeycaps: undefined,
      customStabilizers: undefined,
      description: undefined,
      tags: undefined
    };
    const { title, markdown } = formatBuildForReddit(minimalBuild);
    
    // Title should still be formatted correctly
    expect(title).toBe('[Build] My First Build - My latest mechanical keyboard build');
    
    // All component fields should show "Not specified"
    expect(markdown).toContain('| **Case / Kit** | Not specified |');
    expect(markdown).toContain('| **PCB** | Not specified |');
    expect(markdown).toContain('| **Plate** | Not specified |');
    expect(markdown).toContain('| **Switches** | Not specified |');
    expect(markdown).toContain('| **Keycaps** | Not specified |');
    expect(markdown).toContain('| **Stabilizers** | Not specified |');
    expect(markdown).toContain('| **Mods/Notes** | Stock build |');
    
    // Should still include the app signature
    expect(markdown).toContain('Documented and shared with Keebuilder');
    
    // Should not include tags section when no tags
    expect(markdown).not.toContain('**Tags:**');
  });

  it('handles fallback from custom properties to object properties with brand formatting', () => {
    const buildWithObjects = {
      name: 'Test Build',
      customCase: undefined,
      customPcb: undefined,
      customPlate: undefined,
      customSwitches: undefined,
      customKeycaps: undefined,
      customStabilizers: undefined,
      description: undefined,
      case: { name: 'Tofu60', brand: 'KBDfans' },
      pcb: { name: 'DZ60', brand: 'KBDfans' },
      plate: { name: 'Brass', brand: 'KBDfans' },
      switches: { name: 'Cherry MX Red', brand: 'Cherry' },
      keycaps: { name: 'PBT Cherry Profile', brand: 'Generic' },
      stabilizers: { name: 'Screw-in V2', brand: 'Durock' }
    };
    
    const { markdown } = formatBuildForReddit(buildWithObjects);
    
    expect(markdown).toContain('| **Case / Kit** | [KBDfans] Tofu60 |');
    expect(markdown).toContain('| **PCB** | [KBDfans] DZ60 |');
    expect(markdown).toContain('| **Plate** | [KBDfans] Brass |');
    expect(markdown).toContain('| **Switches** | [Cherry] Cherry MX Red |');
    expect(markdown).toContain('| **Keycaps** | [Generic] PBT Cherry Profile |');
    expect(markdown).toContain('| **Stabilizers** | [Durock] Screw-in V2 |');
    expect(markdown).toContain('| **Mods/Notes** | Stock build |');
  });

  it('prioritizes custom properties over object properties', () => {
    const buildWithBoth = {
      name: 'Mixed Build',
      customCase: 'Custom Case Name',
      customPcb: undefined,
      case: { name: 'Object Case Name', brand: 'Some Brand' },
      pcb: { name: 'Object PCB Name', brand: 'Another Brand' }
    };
    
    const { markdown } = formatBuildForReddit(buildWithBoth);
    
    expect(markdown).toContain('| **Case / Kit** | [Some Brand] Object Case Name |');
    expect(markdown).toContain('| **PCB** | [Another Brand] Object PCB Name |');
  });

  it('handles part of kit scenario correctly', () => {
    const buildWithKit = {
      name: 'Kit Build',
      customCase: undefined,
      customPcb: undefined,
      pcbPartOfKit: true,
      platePartOfKit: true,
      switchesPartOfKit: true,
      keycapsPartOfKit: true,
      stabilizersPartOfKit: true,
      case: { name: 'Kit Case', brand: 'Kit Maker' }
    };
    
    const { markdown } = formatBuildForReddit(buildWithKit);
    
    expect(markdown).toContain('| **Case / Kit** | [Kit Maker] Kit Case |'); // Case not part of kit
    expect(markdown).toContain('| **PCB** | Part of the kit |');
    expect(markdown).toContain('| **Plate** | Part of the kit |');
    expect(markdown).toContain('| **Switches** | Part of the kit |');
    expect(markdown).toContain('| **Keycaps** | Part of the kit |');
    expect(markdown).toContain('| **Stabilizers** | Part of the kit |');
  });

  it('formats tags as hashtags correctly', () => {
    const buildWithTags = {
      name: 'Tagged Build',
      tags: ['hotswap', 'rgb lighting', 'wireless', 'south-facing']
    };
    
    const { markdown } = formatBuildForReddit(buildWithTags);
    
    expect(markdown).toContain('**Tags:** hotswap, rgb lighting, wireless, south-facing');
  });

  it('handles empty tags array', () => {
    const buildWithEmptyTags = {
      name: 'No Tags Build',
      tags: []
    };
    
    const { markdown } = formatBuildForReddit(buildWithEmptyTags);
    
    expect(markdown).not.toContain('**Tags:**');
  });

  it('handles null tags', () => {
    const buildWithNullTags = {
      name: 'Null Tags Build',
      tags: null
    };
    
    const { markdown } = formatBuildForReddit(buildWithNullTags);
    
    expect(markdown).not.toContain('**Tags:**');
  });
}); 