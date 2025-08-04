import { formatBuildForReddit } from './redditFormatter';

describe('formatBuildForReddit', () => {
  const build = {
    name: 'Frost65 - Winter Edition',
    customCase: 'Frost65',
    customPcb: 'Hiney H87a',
    customPlate: 'Aluminum',
    customSwitches: 'Gateron Ink Black V2',
    customKeycaps: 'GMK Frost Witch',
    description: 'Lubed switches, filmed, TX stabs',
  };

  it('returns correct title and markdown for a complete build', () => {
    const { title, markdown } = formatBuildForReddit(build);
    expect(title).toBe('[Build] Frost65 - Winter Edition - My latest mechanical keyboard build');
    expect(markdown).toContain('# Frost65 - Winter Edition');
    expect(markdown).toContain('| **Case** | Frost65 |');
    expect(markdown).toContain('| **Mods/Notes** | Lubed switches, filmed, TX stabs |');
    expect(markdown).toContain('Built and documented with [BuildBoard]');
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
      description: undefined
    };
    const { title, markdown } = formatBuildForReddit(minimalBuild);
    
    // Title should still be formatted correctly
    expect(title).toBe('[Build] My First Build - My latest mechanical keyboard build');
    
    // All component fields should show "Not specified"
    expect(markdown).toContain('| **Case** | Not specified |');
    expect(markdown).toContain('| **PCB** | Not specified |');
    expect(markdown).toContain('| **Plate** | Not specified |');
    expect(markdown).toContain('| **Switches** | Not specified |');
    expect(markdown).toContain('| **Keycaps** | Not specified |');
    expect(markdown).toContain('| **Mods/Notes** | Stock build |');
    
    // Should still include the app signature
    expect(markdown).toContain('Built and documented with [BuildBoard]');
  });

  it('handles fallback from custom properties to object properties', () => {
    const buildWithObjects = {
      name: 'Test Build',
      customCase: undefined,
      customPcb: undefined,
      customPlate: undefined,
      customSwitches: undefined,
      customKeycaps: undefined,
      description: undefined,
      case: { name: 'Tofu60' },
      pcb: { name: 'DZ60' },
      plate: { name: 'Brass' },
      switches: { name: 'Cherry MX Red' },
      keycaps: { name: 'PBT Cherry Profile' }
    };
    
    const { markdown } = formatBuildForReddit(buildWithObjects);
    
    expect(markdown).toContain('| **Case** | Tofu60 |');
    expect(markdown).toContain('| **PCB** | DZ60 |');
    expect(markdown).toContain('| **Plate** | Brass |');
    expect(markdown).toContain('| **Switches** | Cherry MX Red |');
    expect(markdown).toContain('| **Keycaps** | PBT Cherry Profile |');
    expect(markdown).toContain('| **Mods/Notes** | Stock build |');
  });

  it('prioritizes custom properties over object properties', () => {
    const buildWithBoth = {
      name: 'Mixed Build',
      customCase: 'Custom Case Name',
      customPcb: undefined,
      case: { name: 'Object Case Name' },
      pcb: { name: 'Object PCB Name' }
    };
    
    const { markdown } = formatBuildForReddit(buildWithBoth);
    
    expect(markdown).toContain('| **Case** | Custom Case Name |');
    expect(markdown).toContain('| **PCB** | Object PCB Name |');
  });
}); 