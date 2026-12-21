#!/usr/bin/env node
"use strict";

// Check the tool names, arguments, commands and flags written in documents against a saved list.
// This file has no dependencies on purpose: the plugin, CLI and book repositories run a copy of it in CI.
//
//   node docs-names.cjs --names tool-names.json --root <repo> [--base <base checkout> [--base-names <json>]]
//
// Exit 0: no (new) finding. Exit 1: findings. Exit 2: could not check (bad input, nothing to scan).

const fs = require("fs");
const path = require("path");

// A line that says a thing is gone or unavailable is not a usage of it.
const REMOVAL_LINE = /\b(removed|no longer|not available|not accepted|deprecated|was dropped)\b|廃止|使えません|使えなくなりました|削除されました/i;
// "when the tool definition has `sql`": the argument is named under its own condition, not offered as always there.
const CONDITIONAL_ARG = /(?:(?:when|if) the tool definition has (?:an? )?|道具の定義に\s*)`([A-Za-z0-9_]+)`/g;
const SKIP_DIRS = new Set([".git", "node_modules", "package", "images"]);

/**
 * @param {string} file - a document path
 * @returns {string} "ja" for Japanese documents (.ja.md or a ja/ folder), else "en"
 */
function languageOf(file) {
  return /\.ja\.md$|(^|\/)ja\//.test(file) ? "ja" : "en";
}

/**
 * @param {string} cell - a table cell or heading
 * @returns {string} the text with markdown links reduced to their label and emphasis removed
 */
function plain(cell) {
  return cell.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").trim();
}

/**
 * @param {string} row - one table line
 * @returns {Array<string>} its cells
 */
function cells(row) {
  return row.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(function (c) { return c.replace(/\\\|/g, "|").trim(); });
}

/**
 * Splits a markdown document into lines with their heading path, fence state and table position.
 * @param {string} text
 * @returns {Array<{n: number, text: string, section: string, headings: Array<string>, fence: boolean,
 *   row: ?Array<string>, header: ?Array<string>, table: ?number, paragraph: string}>}
 */
function parse(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const stack = [];
  let fence = null;
  let header = null;
  let table = null;
  let tables = 0;
  const out = lines.map(function (line, i) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line);
    let inFence = !!fence;
    if (marker) {
      if (!fence) fence = marker[1][0];
      else if (marker[1][0] === fence) fence = null;
      inFence = true;
    }
    const heading = inFence ? null : /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      stack.length = heading[1].length - 1;
      stack[heading[1].length - 1] = plain(heading[2]).replace(/\s*\{[^}]*\}\s*$/, "").replace(/`/g, "");
    }
    let row = null;
    if (!inFence && /^\s*\|/.test(line)) {
      const parts = cells(line);
      if (!header) {
        header = parts;
        table = ++tables;
      } else if (!parts.every(function (c) { return /^:?-+:?$/.test(c); })) {
        row = parts;
      }
    } else {
      header = null;
      table = null;
    }
    return {
      n: i + 1, text: line, fence: inFence, headings: stack.filter(Boolean),
      section: stack[1] !== undefined ? stack[1] : (stack[0] || ""),
      row: row, header: row ? header : null, table: row ? table : null,
    };
  });
  return out;
}

/**
 * @param {string} line
 * @returns {Array<string>} the contents of its inline code spans
 */
function codeSpans(line) {
  const found = [];
  const re = /`([^`]+)`/g;
  let m;
  while ((m = re.exec(line))) found.push(m[1]);
  return found;
}

/**
 * Builds the lookup sets of one document's products.
 * @param {Object} names - tool-names.json: {products: {<product>: {tools: {name: {args, enums}}, commands, flags}}, gone: []}
 * @param {Array<string>} products
 * @returns {{tools: Map, args: Set, enums: Set, commands: Map, flags: Set, gone: Set, goneFlags: Set}}
 */
function vocabulary(names, products) {
  const tools = new Map();
  const args = new Set();
  const enums = new Set();
  const commands = new Map();
  const flags = new Set();
  const gone = new Set();
  const goneFlags = new Set();
  const goneFields = new Set();
  const goneCommands = new Set();
  const globalFlags = new Set();
  products.forEach(function (product) {
    const list = names.products[product];
    if (!list) throw new Error("No name list for product " + product);
    Object.keys(list.tools || {}).forEach(function (name) {
      const tool = list.tools[name];
      const previous = tools.get(name) || { args: new Set(), enums: new Set(), required: new Set() };
      (tool.args || []).forEach(function (a) { previous.args.add(a); args.add(a); });
      (tool.enums || []).forEach(function (e) { previous.enums.add(e); enums.add(e); });
      (tool.required || []).forEach(function (a) { previous.required.add(a); });
      tools.set(name, previous);
    });
    Object.keys(list.commands || {}).forEach(function (command) {
      commands.set(command, new Set(list.commands[command].flags || []));
      (list.commands[command].flags || []).forEach(function (f) { flags.add(f); });
    });
    (list.flags || []).forEach(function (f) { flags.add(f); });
    (list.gone || []).forEach(function (n) { gone.add(n); });
    (list.goneFlags || []).forEach(function (f) { goneFlags.add(f); });
    (list.goneFields || []).forEach(function (f) { goneFields.add(f); });
    (list.goneCommands || []).forEach(function (c) { goneCommands.add(c); });
    (list.globalFlags || []).forEach(function (f) { globalFlags.add(f); });
  });
  gone.forEach(function (n) { if (tools.has(n)) gone.delete(n); });
  flags.forEach(function (f) { goneFlags.delete(f); });
  commands.forEach(function (_flags, c) { goneCommands.delete(c); });
  return { tools: tools, args: args, enums: enums, commands: commands, flags: flags, gone: gone, goneFlags: goneFlags, goneFields: goneFields, goneCommands: goneCommands, globalFlags: globalFlags };
}

/**
 * @param {Array<Array<string>>} rows - body rows of one table
 * @param {Map} tools
 * @returns {number} the column that names a tool most often, or -1 when this is not a tool table
 */
function toolColumn(rows, tools) {
  let best = -1;
  let bestCount = 0;
  const width = rows.reduce(function (w, r) { return Math.max(w, r.length); }, 0);
  for (let c = 0; c < width; c++) {
    const count = rows.filter(function (r) { return r[c] !== undefined && tools.has(plain(r[c]).replace(/`/g, "")); }).length;
    if (count > bestCount) { bestCount = count; best = c; }
  }
  return bestCount * 2 >= rows.length ? best : -1;
}

/**
 * @param {string} heading - a heading such as "dataset query" or "expl server dataset query"
 * @param {Map} commands - keys like "server dataset query"
 * @returns {?string} the command the heading names
 */
function commandOfHeading(heading, commands) {
  const h = heading.replace(/^expl\s+/, "").trim();
  if (commands.has("server " + h)) return "server " + h;
  return commands.has(h) ? h : null;
}

/**
 * Finds the longest known command written after "expl".
 * @param {string} words - the text following "expl "
 * @param {Map} commands
 * @returns {?string}
 */
function commandOfText(words, commands) {
  const parts = words.split(/\s+/);
  for (let n = Math.min(parts.length, 4); n > 0; n--) {
    const key = parts.slice(0, n).join(" ");
    if (commands.has(key)) return key;
  }
  return null;
}

/**
 * A command continued with a trailing backslash is one line. The joined lines stay, empty, so numbers hold.
 * @param {string} text
 * @returns {string}
 */
function joinContinued(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let start = -1;
  for (let i = 0; i < lines.length - 1; i++) {
    const at = start < 0 ? i : start;
    if (!/\\$/.test(lines[at])) { start = -1; continue; }
    lines[at] = lines[at].slice(0, -1).trimEnd() + " " + lines[i + 1].trim();
    lines[i + 1] = "";
    start = at;
  }
  return lines.join("\n");
}

/**
 * @param {Array<string>} headings - of one line, outermost first
 * @param {Map} tools
 * @returns {?string} the tool whose own section the line is in
 */
function sectionTool(headings, tools) {
  for (let i = headings.length - 1; i >= 0; i--) if (tools.has(headings[i])) return headings[i];
  return null;
}

/**
 * The name checks (check A) of one document.
 * @param {{file: string, text: string, products: Array<string>}} doc
 * @param {Object} names - tool-names.json
 * @returns {Array<{check: string, kind: string, fact: string, op: string, file: string, line: number, section: string, lang: string, text: string}>}
 */
function checkNames(doc, names) {
  const vocab = vocabulary(names, doc.products);
  const isCli = doc.products.some(function (p) { return /-cli$/.test(p); });
  // A Desktop page may send the reader to an "expl server" command: that one is the server CLI's.
  const server = isCli && doc.products.indexOf("server-cli") < 0 && names.products["server-cli"]
    ? vocabulary(names, ["server-cli"]) : null;
  const lines = parse(joinContinued(doc.text));
  const rowsByTable = new Map();
  lines.forEach(function (l) {
    if (!l.row) return;
    if (!rowsByTable.has(l.table)) rowsByTable.set(l.table, []);
    rowsByTable.get(l.table).push(l.row);
  });
  const toolColumns = new Map();
  rowsByTable.forEach(function (rows, table) { toolColumns.set(table, toolColumn(rows, vocab.tools)); });
  const findings = [];
  function add(line, kind, fact, op, product) {
    findings.push({ ...(product ? { product: product } : {}), check: "A", kind: kind, fact: fact, op: op, file: doc.file, line: line.n,
      section: line.section, lang: languageOf(doc.file), text: line.text.trim().slice(0, 200) });
  }

  lines.forEach(function (line) {
    if (REMOVAL_LINE.test(line.text)) return;
    const spans = line.fence ? [line.text] : codeSpans(line.text);
    const column = line.row ? toolColumns.get(line.table) : -1;
    const rowTool = column >= 0 && line.row[column] !== undefined ? plain(line.row[column]).replace(/`/g, "") : null;

    // A name in a tool table that the list does not have.
    if (rowTool && !vocab.tools.has(rowTool) && /^[a-z]+(_[a-z]+)+$/.test(rowTool)) add(line, "unknown-tool", "unknown-tool", rowTool);

    spans.forEach(function (span) {
      // A result field this release no longer returns.
      vocab.goneFields.forEach(function (field) {
        if (new RegExp("(^|[^A-Za-z0-9_])" + field.replace(/[.[\]]/g, "\\$&") + "($|[^A-Za-z0-9_])").test(span)) {
          add(line, "removed-field", "removed-field", field);
        }
      });
      // A removed or unavailable tool used anywhere.
      (span.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []).forEach(function (word) {
        if (vocab.gone.has(word)) add(line, "unavailable-tool", "unavailable-tool", word);
      });
      // Call patterns: tool(arg=..) or tool({arg: ..}).
      const call = /\b([a-z][a-z0-9_]*)\(\{?([^()]*?)\}?\)/g;
      let m;
      while ((m = call.exec(span))) {
        const tool = vocab.tools.get(m[1]);
        if (!tool) continue;
        const keys = /(?:^|,)\s*([A-Za-z_][A-Za-z0-9_]*)\s*[=:]/g;
        let k;
        while ((k = keys.exec(m[2]))) if (!tool.args.has(k[1])) add(line, "unknown-arg", "unknown-arg:" + k[1], m[1]);
      }
    });

    // In a tool's row: an argument that belongs only to other tools, or a wrong name in the arguments column.
    if (rowTool && vocab.tools.has(rowTool)) {
      const tool = vocab.tools.get(rowTool);
      line.row.forEach(function (cell, c) {
        if (c === column) return;
        const argsColumn = /argument|引数/i.test(line.header[c] || "");
        const conditional = new Set(Array.from(cell.matchAll(CONDITIONAL_ARG), function (m) { return m[1]; }));
        codeSpans(cell).forEach(function (span) {
          if (!/^[a-z][a-z0-9_]*$/.test(span) || tool.args.has(span) || tool.enums.has(span) || vocab.tools.has(span) || conditional.has(span)) return;
          if (argsColumn) add(line, "unknown-arg", "unknown-arg:" + span, rowTool);
          else if (vocab.args.has(span)) add(line, "foreign-arg", "foreign-arg:" + span, rowTool);
        });
      });
    }

    // A tool's own parameter table: its first column lists that tool's arguments.
    if (line.row && !rowTool && /^(name|argument|parameter|引数|名前|パラメータ)/i.test(line.header[0] || "")) {
      const own = sectionTool(line.headings, vocab.tools);
      const name = /^`([a-z][a-z0-9_]*)`$/.exec(line.row[0] || "");
      const result = /response|result|return|返り値|戻り値|結果|返す/i.test(line.headings[line.headings.length - 1] || "");
      if (own && name && !result && !vocab.tools.get(own).args.has(name[1])) add(line, "unknown-arg", "unknown-arg:" + name[1], own);
    }

    if (isCli) checkCli(line, vocab, server, add);
  });
  return dedupe(findings);
}

/**
 * @param {string} text - a command line
 * @returns {string} up to the first shell separator outside quotes: what follows is another program's
 */
function firstCommand(text) {
  let quote = null;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === ";" || text.startsWith("&&", i) || text.startsWith("||", i) || text.startsWith(" | ", i)) return text.slice(0, i);
  }
  return text;
}

/**
 * CLI commands and flags on one line.
 * @param {Object} line - one parsed line
 * @param {Object} vocab - of the document's products
 * @param {?Object} server - the server CLI's vocabulary, when the document's own products do not include it
 * @param {function(Object, string, string, string)} add
 */
function checkCli(line, vocab, server, add) {
  // A command is something written as code; "expl server reads ..." in a sentence is not one.
  const code = line.fence ? line.text : codeSpans(line.text).join(" \u0000 ");
  const whole = line.fence || !!line.row;
  const flagRow = line.row && /^`--/.test(line.row[0]);
  const found = function (text) { return text.match(/(?<![\w-])--[a-z][a-z0-9-]*/g) || []; };
  const headed = function () {
    for (let i = line.headings.length - 1; i >= 0; i--) {
      const command = commandOfHeading(line.headings[i], vocab.commands);
      if (command) return command;
    }
    return null;
  };
  const check = function (flags, command, words) {
    const op = command ? command.replace(/^server /, "") : "server";
    flags.forEach(function (flag) {
      const name = flag.slice(2);
      const known = command && words.commands.get(command);
      const ok = known ? known.has(name) || globalFlag(words, name) : words.flags.has(name);
      if (!ok) add(line, "unknown-flag", "unknown-flag:" + flag, op,
        command ? (/^server /.test(command) ? "server-cli" : "desktop-cli") : undefined);
    });
  };

  // One piece per "expl": each command owns only the flags written after it.
  let written = false;
  code.split(/(?=\bexpl\s)/).forEach(function (whole_) {
    const piece = firstCommand(whole_);
    const match = /^expl\s+((?:[a-z][a-z-]*)(?:\s+[a-z][a-z-]*)*)/.exec(piece);
    if (!match) return;
    written = true;
    const parts = match[1].split(/\s+/);
    const words = server && parts[0] === "server" ? server : vocab;
    const command = commandOfText(match[1], words.commands);
    // A command the previous release had: renamed or removed.
    const removed = commandOfText(match[1], words.goneCommands);
    if (removed && (!command || command.length < removed.length)) return add(line, "unknown-command", "unknown-command:" + removed, removed, /^server /.test(removed) ? "server-cli" : "desktop-cli");
    // The server CLI's commands are all listed, so a word after a known noun that is no command is a mistake.
    if (!command && parts[0] === "server") {
      let depth = 1;
      const keys = Array.from(words.commands.keys());
      while (depth < parts.length && keys.some(function (k) {
        const prefix = parts.slice(0, depth + 1).join(" ");
        return k === prefix || k.indexOf(prefix + " ") === 0;
      })) depth++;
      if (depth < parts.length) {
        const unknown = parts.slice(0, depth + 1).join(" ");
        add(line, "unknown-command", "unknown-command:" + unknown, unknown, "server-cli");
      }
    }
    // Where a flag is clearly one of expl's (a row or code line with its command, the span holding the
    // command in a sentence), it must exist for that command.
    if (!flagRow) check(found(whole ? piece : piece.split("\u0000")[0]), command || headed(), words);
  });
  if (flagRow) check(found(line.row[0]), headed(), vocab);
  if (flagRow || (whole && written)) return;
  // Elsewhere a flag may belong to another program: only a flag expl used to have or does not serve is stale.
  const command = headed();
  codeSpans(line.text).filter(function (s) { return !/\bexpl\s/.test(s); }).forEach(function (span) {
    found(span).forEach(function (flag) {
      if (vocab.goneFlags.has(flag.slice(2))) add(line, "unknown-flag", "unknown-flag:" + flag, command ? command.replace(/^server /, "") : "server");
    });
  });
}

/**
 * @param {Object} vocab
 * @param {string} name - a flag without dashes
 * @returns {boolean} whether it is accepted by every command
 */
function globalFlag(vocab, name) {
  return vocab.globalFlags.has(name) || vocab.flags.has(name) && !Array.from(vocab.commands.values()).some(function (flags) { return flags.has(name); });
}

/**
 * @param {Array<Object>} findings
 * @returns {Array<Object>} one per check, file, line, fact and operation
 */
function dedupe(findings) {
  const seen = new Set();
  return findings.filter(function (f) {
    const key = [f.check, f.product, f.file, f.line, f.fact, f.op].join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * @param {string} root
 * @returns {Array<string>} markdown files under root, as relative paths
 */
function walk(root) {
  const out = [];
  (function visit(dir) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(function (entry) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) visit(full);
      } else if (/\.mdx?$/.test(entry.name)) {
        out.push(path.relative(root, full).split(path.sep).join("/"));
      }
    });
  })(root);
  return out.sort();
}

/**
 * @param {string} file
 * @param {Array<{match: string, products: Array<string>}>} scope - path prefixes or regular expressions
 * @returns {Array<string>} the products the file documents, or [] when it is out of scope
 */
function productsOf(file, scope) {
  const rule = scope.find(function (s) { return new RegExp(s.match).test(file); });
  return rule ? rule.products : [];
}

/**
 * Checks every document of a checkout that the name list's scope covers.
 * @param {string} root
 * @param {Object} names
 * @returns {{scanned: number, findings: Array<Object>}}
 */
function checkTree(root, names) {
  let scanned = 0;
  let findings = [];
  walk(root).forEach(function (file) {
    const products = productsOf(file, names.scope);
    if (!products.length) return;
    scanned++;
    findings = findings.concat(checkNames({ file: file, text: fs.readFileSync(path.join(root, file), "utf8"), products: products }, names));
  });
  return { scanned: scanned, findings: findings };
}

/**
 * Findings of the head that the base did not have; a moved line is the same finding.
 * @param {Array<Object>} head
 * @param {Array<Object>} base
 * @returns {Array<Object>}
 */
function newFindings(head, base) {
  const left = new Map();
  const key = function (f) { return [f.product, f.file, f.fact, f.op, f.text].join("|"); };
  base.forEach(function (f) { left.set(key(f), (left.get(key(f)) || 0) + 1); });
  return head.filter(function (f) {
    const count = left.get(key(f)) || 0;
    if (count) left.set(key(f), count - 1);
    return !count;
  });
}

/**
 * @param {Array<string>} argv
 * @returns {number} the exit code
 */
function main(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i += 2) {
    const flag = argv[i];
    if (["--names", "--root", "--base", "--base-names"].indexOf(flag) < 0 || argv[i + 1] === undefined) {
      process.stdout.write(JSON.stringify({ verdict: "UNDETERMINED", error: "usage: docs-names --names <json> --root <dir> [--base <dir>] [--base-names <json>]" }) + "\n");
      return 2;
    }
    options[flag.slice(2)] = argv[i + 1];
  }
  try {
    const names = JSON.parse(fs.readFileSync(options.names, "utf8"));
    const head = checkTree(options.root, names);
    if (!head.scanned) throw new Error("no document in scope under " + options.root);
    let findings = head.findings;
    if (options.base) {
      const baseNames = options["base-names"] ? JSON.parse(fs.readFileSync(options["base-names"], "utf8")) : names;
      findings = newFindings(findings, checkTree(options.base, baseNames).findings);
    }
    process.stdout.write(JSON.stringify({ verdict: findings.length ? "FAIL" : "PASS", scanned: head.scanned, findings: findings }) + "\n");
    return findings.length ? 1 : 0;
  } catch (e) {
    process.stdout.write(JSON.stringify({ verdict: "UNDETERMINED", error: e.message }) + "\n");
    return 2;
  }
}

module.exports = {
  parse: parse, codeSpans: codeSpans, plain: plain, languageOf: languageOf, checkNames: checkNames,
  checkTree: checkTree, newFindings: newFindings, productsOf: productsOf, walk: walk, main: main,
  REMOVAL_LINE: REMOVAL_LINE,
};

if (require.main === module) process.exitCode = main(process.argv.slice(2));
