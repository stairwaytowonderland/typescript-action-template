// pkg-utils.mjs
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, extname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const NESTED_MODULES = {
	'#toolkit/utils': 'toolkit-utils',
}

function escapeRegExp(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function rewriteNestedModuleLinks(content, isInsideFlattenedModule = false) {
	let result = content

	for (const [nestedPath, flatSlug] of Object.entries(NESTED_MODULES)) {
		const escapedPath = escapeRegExp(nestedPath)

		// Replace nested module path inside Markdown link URLs: ](...toolkit/utils/...) -> ](...toolkit-utils/...)
		result = result.replace(new RegExp(`(\\]\\([^)]*?)${escapedPath}(/[^)]*\\))`, 'g'), `$1${flatSlug}$2`)
	}

	// Files moved up one directory level (docs/toolkit/utils/* -> docs/toolkit-utils/*)
	// need one fewer "../" when linking back to root docs/
	if (isInsideFlattenedModule) {
		result = result.replace(/\]\(\.\.\/\.\.\/(?!\.\.\/)/g, '](../')
	}

	return result
}

export function rewriteDocsLinks(content) {
	const moduleRoute = (name, hash = '') => `module/${name.replace(/\//g, '-')}/${hash}`

	return content
		.replace(/\[([#A-Za-z0-9_/-]+)\]\(\/\/readme\)/g, (_match, name) => `[${name}](${moduleRoute(name)})`)
		.replace(
			/\[([#A-Za-z0-9_/-]+)\]\(\/(?:docs\/)?([A-Za-z0-9_/-]+)(?:\/readme)?\)/g,
			(_match, label, name) => `[${label}](${moduleRoute(name)})`
		)
		.replace(
			/\]\((?:\.\/)?([A-Za-z0-9_/-]+)\/README\.md(#[^)]+)?\)/g,
			(_match, name, hash = '') => `](${moduleRoute(name, hash)})`
		)
		.replace(
			/\]\((?:\.\/)?([A-Za-z0-9_/-]+)\.md(#[^)]+)?\)/g,
			(_match, name, hash = '') => `](${moduleRoute(name, hash)})`
		)
}

export async function flattenModuleLinks(basePath = 'docs') {
	if (!existsSync(basePath)) {
		throw new Error(`Missing directory: ${basePath}`)
	}

	// Step 1: Move nested module directories to flat slug directories
	const movedRoots = new Set()
	for (const [nestedPath, flatSlug] of Object.entries(NESTED_MODULES)) {
		const sourceDir = join(basePath, ...nestedPath.split('/'))
		const targetDir = join(basePath, flatSlug)

		if (existsSync(sourceDir)) {
			await rm(targetDir, { recursive: true, force: true })
			await mkdir(dirname(targetDir), { recursive: true })
			await rename(sourceDir, targetDir)
			movedRoots.add(targetDir)

			// Clean up empty parent directory (e.g. docs/toolkit) if nothing else is inside
			const parentDir = dirname(sourceDir)
			if (parentDir !== basePath && existsSync(parentDir)) {
				const remaining = await readdir(parentDir)
				if (remaining.length === 0) {
					await rm(parentDir, { recursive: true })
				}
			}
		}
	}

	// Step 2: Rewrite Markdown links across all .md files
	const entries = await readdir(basePath, { recursive: true, withFileTypes: true })
	let updatedCount = 0

	for (const entry of entries) {
		if (!entry.isFile() || extname(entry.name) !== '.md') {
			continue
		}

		const parentPath = entry.parentPath ?? entry.path ?? basePath
		const filePath = join(parentPath, entry.name)
		const isInsideMovedModule = [...movedRoots].some(
			(root) => filePath === root || filePath.startsWith(`${root}/`) || filePath.startsWith(`${root}\\`)
		)

		const original = await readFile(filePath, 'utf8')
		const updated = rewriteNestedModuleLinks(original, isInsideMovedModule)

		if (updated !== original) {
			await writeFile(filePath, updated)
			updatedCount += 1
		}
	}

	return `Flattened module folders and updated links in ${updatedCount} file(s) under ${basePath}`
}

export async function generateDocsIndex(
	basePath = 'docs',
	sourcePath = `${basePath}/README.md`,
	outputPath = `${basePath}/.index.md`
) {
	if (!existsSync(sourcePath)) {
		throw new Error(`Missing ${sourcePath}`)
	}

	const source = await readFile(sourcePath, 'utf8')
	const output = rewriteDocsLinks(source)

	await mkdir(dirname(outputPath), { recursive: true })
	await writeFile(outputPath, output)

	return `Generated ${outputPath} from ${sourcePath}`
}

const commands = {
	'flatten-module-links': flattenModuleLinks,
	'build-docs-fix-links': generateDocsIndex,
}

async function main() {
	const command = process.argv[2]
	const run = command ? commands[command] : undefined

	if (!run) {
		throw new Error(
			`Unknown or missing command: ${command ?? '(none)'}. Available: ${Object.keys(commands).join(', ')}`
		)
	}

	const args = process.argv.slice(3)
	const message = await run(...args)
	console.log(message)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	await main()
}
