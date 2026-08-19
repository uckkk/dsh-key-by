import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "按键索引";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "key_by",
    description: "用对象某字段作为键建立索引。",
    parameters: {"items":{"type":"array","required":true,"items":{"type":"json"},"description":"对象数组"},"key":{"type":"string","required":true,"description":"字段名"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const m = {}; for (const it of a.items) m[it[a.key]] = it; return { output: m }; })(args),
  }));
}

export { apply, inject, name };
