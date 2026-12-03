/** @fileoverview Consumed SelectionEngine lock state from vcl/source/window/seleng.cxx. */

/** Modifier state of a native selection engine, independent of its input surface. */
export class SelectionEngine {
  private nLockedMods = 0;

  /** Locks the supplied native key mask. @param modifiers - Native modifier bits. @returns Nothing. */
  LockModifiers(modifiers: number): void {
    this.nLockedMods = modifiers;
  }

  /** Reads the same mask used when processing a pointer gesture. @returns Native modifier bits. */
  GetLockedModifiers(): number {
    return this.nLockedMods;
  }

  /** Combines the actual event with the remembered selection lock. @param modifiers - Physical event modifiers. @returns Effective modifiers. */
  GetMouseModifiers(modifiers: number): number {
    return modifiers | this.nLockedMods;
  }

  /** Releases modifiers as in the native reset. @returns Nothing. */
  Reset(): void {
    this.nLockedMods = 0;
  }
}
