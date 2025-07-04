import { formatBuildForReddit } from './redditFormatter';

describe('formatBuildForReddit', () => {
  const build = {
    title: 'Frost65 - Winter Edition',
    case: 'Frost65',
    pcb: 'Hiney H87a',
    plate: 'Aluminum',
    switches: 'Gateron Ink Black V2',
    keycaps: 'GMK Frost Witch',
    notes: 'Lubed switches, filmed, TX stabs',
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
    const buildNoNotes = { ...build, notes: undefined };
    const { markdown } = formatBuildForReddit(buildNoNotes);
    expect(markdown).toContain('| **Mods/Notes** | Stock build |');
  });

  it('handles build with only title filled', () => {
    const minimalBuild = {
      title: 'My First Build',
      case: undefined,
      pcb: undefined,
      plate: undefined,
      switches: undefined,
      keycaps: undefined,
      notes: undefined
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
}); 