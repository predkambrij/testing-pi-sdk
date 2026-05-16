import { stdin as input, stdout as output } from "node:process";
import readline from "node:readline";
import {
  AuthStorage,
  createAgentSession,
  ModelRegistry,
  SessionManager,
} from "@earendil-works/pi-coding-agent";

const provider = "zai";
const modelId = process.env.PI_MODEL;

if (!modelId) {
  throw new Error("PI_MODEL is required");
}

const authStorage = AuthStorage.create();
const modelRegistry = ModelRegistry.create(authStorage);
const model = modelRegistry.find(provider, modelId);

if (!model) {
  throw new Error(`Model not found: ${provider}/${modelId}`);
}

const { session } = await createAgentSession({
  authStorage,
  model,
  modelRegistry,
  sessionManager: SessionManager.inMemory(),
  thinkingLevel: "medium",
});

session.subscribe((event) => {
  if (event.type === "message_update" && event.assistantMessageEvent.type === "text_delta") {
    output.write(event.assistantMessageEvent.delta);
  }
});

const rl = readline.createInterface({ input, output, prompt: "> " });

console.log(`SDK session ready: ${model.provider}/${model.id}`);
console.log('Type a prompt, or "exit" to quit.');

try {
  rl.prompt();
  for await (const prompt of rl) {
    const trimmed = prompt.trim();
    if (!trimmed) {
      rl.prompt();
      continue;
    }
    if (trimmed === "exit" || trimmed === "quit") break;

    await session.prompt(prompt);
    output.write("\n");
    rl.prompt();
  }
} finally {
  rl.close();
  session.dispose();
}
