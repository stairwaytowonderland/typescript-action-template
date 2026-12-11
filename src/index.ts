/**
 * Barrel file for the GitHub Action.
 *
 * This file simply imports and runs the main logic of the action.
 *
 * @example
 * ```bash
 * $ node src/index.js
 * ```
 *
 * @packageDocumentation
 * @category Application
 */

import { run } from './main.js'

/* istanbul ignore next */
run()
