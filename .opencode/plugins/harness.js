import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PLUGIN_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(PLUGIN_DIRECTORY, "../..");
const SKILLS_DIRECTORY = path.join(PLUGIN_ROOT, "skills");
const MCP_CONFIG_PATH = path.join(PLUGIN_ROOT, ".mcp.json");
const MAX_SKILL_DEPTH = 6;

function loadMcpServers() {
	try {
		const parsed = JSON.parse(readFileSync(MCP_CONFIG_PATH, "utf8"));
		return Object.entries(parsed.mcpServers ?? {});
	} catch (error) {
		console.error("[harness] failed to load .mcp.json:", error);
		return [];
	}
}

function toOpenCodeServer(server) {
	if (server.command) {
		const config = {
			type: "local",
			command: [server.command, ...(server.args ?? [])],
		};
		if (server.env && Object.keys(server.env).length > 0) {
			config.environment = server.env;
		}
		return config;
	}
	if (server.url) {
		const config = { type: "remote", url: server.url };
		if (server.headers) {
			config.headers = server.headers;
		}
		return config;
	}
	return undefined;
}

function collectSkillFiles(directory, depth = 0) {
	if (depth > MAX_SKILL_DEPTH) {
		return [];
	}
	const files = [];
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		if (entry.name.startsWith(".") || entry.name === "node_modules") {
			continue;
		}
		const entryPath = path.join(directory, entry.name);
		if (entry.isDirectory()) {
			files.push(...collectSkillFiles(entryPath, depth + 1));
		} else if (entry.isFile() && entry.name === "SKILL.md") {
			files.push(entryPath);
		}
	}
	return files;
}

function extractFrontmatter(contents) {
	const match = contents.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
	if (!match) {
		return { attributes: {}, body: contents };
	}

	const attributes = {};
	let lastKey = null;
	for (const rawLine of match[1].split("\n")) {
		const line = rawLine.replace(/\r$/, "");
		const separator = line.indexOf(":");
		if (separator > 0 && !/^\s/.test(line)) {
			const key = line.slice(0, separator).trim();
			const value = line.slice(separator + 1).trim();
			attributes[key] = /^(>[+-]?|\|[+-]?)$/.test(value) ? "" : value;
			lastKey = key;
		} else if (lastKey !== null && line.trim() !== "") {
			attributes[lastKey] = `${attributes[lastKey]} ${line.trim()}`.trim();
		}
	}

	for (const key of Object.keys(attributes)) {
		attributes[key] = attributes[key].replace(/^(["'])([\s\S]*)\1$/, "$2");
	}

	return { attributes, body: match[2] };
}

function loadSkills() {
	return collectSkillFiles(SKILLS_DIRECTORY).map((skillPath) => {
		const contents = readFileSync(skillPath, "utf8");
		const { attributes, body } = extractFrontmatter(contents);
		const id = path.basename(path.dirname(skillPath));
		const skill = {
			id,
			name: attributes.name || id,
			path: skillPath,
			content: body,
		};
		if (attributes.description) {
			skill.description = attributes.description;
		}
		if (attributes["disable-model-invocation"] === "true") {
			skill.autoinvoke = false;
		}
		return skill;
	});
}

async function registerSkills(context) {
	if (!context.skill || typeof context.skill.transform !== "function") {
		return;
	}
	try {
		const skills = loadSkills();
		await context.skill.transform((editor) => {
			for (const skill of skills) {
				try {
					if (editor.get(skill.id)) {
						continue;
					}
					editor.add(skill);
				} catch (error) {
					console.error(
						`[harness] skill "${skill.id}" rejected by host, skipping:`,
						error,
					);
				}
			}
		});
	} catch (error) {
		console.error("[harness] skill registration failed:", error);
	}
}

async function registerMcpServers(context) {
	if (!context.mcp || typeof context.mcp.transform !== "function") {
		return;
	}
	try {
		const mcpServers = loadMcpServers();
		await context.mcp.transform((editor) => {
			for (const [name, server] of mcpServers) {
				try {
					if (editor.get(name)) {
						continue;
					}
					const config = toOpenCodeServer(server);
					if (config) {
						editor.set(name, config);
					}
				} catch (error) {
					console.error(
						`[harness] MCP server "${name}" rejected by host, skipping:`,
						error,
					);
				}
			}
		});
	} catch (error) {
		console.error("[harness] MCP server registration failed:", error);
	}
}

export const HarnessPlugin = async () => ({
	config: async (config) => {
		if (Array.isArray(config.skills)) {
			return;
		}
		config.skills = config.skills || {};
		config.skills.paths = config.skills.paths || [];
		if (!config.skills.paths.includes(SKILLS_DIRECTORY)) {
			config.skills.paths.push(SKILLS_DIRECTORY);
		}
		config.mcp = config.mcp || {};
		for (const [name, server] of loadMcpServers()) {
			try {
				if (config.mcp[name]) {
					continue;
				}
				const serverConfig = toOpenCodeServer(server);
				if (serverConfig) {
					config.mcp[name] = { ...serverConfig, enabled: true };
				}
			} catch (error) {
				console.error(`[harness] failed to configure MCP server "${name}":`, error);
			}
		}
	},
});

async function setup(context) {
	if (!context) {
		return;
	}
	await registerSkills(context);
	await registerMcpServers(context);
}

export default {
	id: "harness",
	server: HarnessPlugin,
	setup,
};
