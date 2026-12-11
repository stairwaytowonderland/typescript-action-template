[**typescript-action-template**](../README.md)

***

[typescript-action-template](../README.md) / main

# main

Main entry for the GitHub Action.

This file contains the main entry for the GitHub Action,
which gathers inputs and invokes the run function.

## Example

```ts
import { run } from './main.js'
run()
```

## Functions

| Function | Description |
| ------ | ------ |
| [getInputs](functions/getInputs.md) | Retrieves the sanitized action inputs as an instance of the Inputs class. |
| [run](functions/run.md) | Runs the main logic for the GitHub Action. |

## References

### default

Renames and re-exports [run](functions/run.md)
