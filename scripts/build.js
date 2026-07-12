import { readdirSync, statSync } from "fs";
import { join, resolve } from "path";
import { execFileSync } from "child_process";
import { pathToFileURL } from "url";

const rootDir = resolve(process.cwd());
const srcDir = resolve(rootDir, "src");

const collectJsFiles = (directory) => {
	const entries = readdirSync(directory);
	const files = [];

	for (const entry of entries) {
		const absolutePath = join(directory, entry);
		const stats = statSync(absolutePath);

		if (stats.isDirectory()) {
			files.push(...collectJsFiles(absolutePath));
			continue;
		}

		if (absolutePath.endsWith(".js")) {
			files.push(absolutePath);
		}
	}

	return files;
};

const files = collectJsFiles(srcDir);

for (const filePath of files) {
	execFileSync(process.execPath, ["--check", filePath], {
		stdio: "inherit",
	});
}

await import(pathToFileURL(resolve(srcDir, "app.js")).href);

console.log(`Build validation passed for ${files.length} source files.`);