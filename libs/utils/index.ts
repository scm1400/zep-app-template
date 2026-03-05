/**
 * Shared utility functions.
 * Add your shared helper functions here.
 */

export function clamp(value: number, min: number, max: number): number {
	if (value < min) return min;
	if (value > max) return max;
	return value;
}
