import { createInterface } from 'node:readline'
import { stripUndefinedDeep } from '../core/io.ts'
import { CORE_TOOL_SPECS } from '../core/tool-specs.ts'
import { VERSION } from '../core/version.ts'

export const MCP_PROTOCOL_VERSION = '2024-11-05'
export const MCP_SERVER_INFO = {
  name: 'career-compass',
  version: VERSION,
} as const

export interface JsonRpcRequest {
  readonly jsonrpc?: string
  readonly id?: string | number | null
  readonly method: string
  readonly params?: Record<string, unknown>
}

export interface JsonRpcResponse {
  readonly jsonrpc: '2.0'
  readonly id: string | number | null
  readonly result?: unknown
  readonly error?: { readonly code: number; readonly message: string }
}

/**
 * Pure JSON-RPC 2.0 request dispatcher for the Career Compass stdio MCP server.
 * Returns `null` for notifications (requests without an `id`).
 */
export async function handleMcpRequest(
  req: JsonRpcRequest,
  workspaceRoot: string,
): Promise<JsonRpcResponse | null> {
  const isNotification = req.id === undefined

  if (req.method === 'notifications/initialized' || req.method === 'initialized') {
    return null
  }

  if (req.method === 'initialize') {
    if (isNotification) return null
    return {
      jsonrpc: '2.0',
      id: req.id ?? null,
      result: {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: MCP_SERVER_INFO,
      },
    }
  }

  if (req.method === 'ping') {
    if (isNotification) return null
    return { jsonrpc: '2.0', id: req.id ?? null, result: {} }
  }

  if (req.method === 'tools/list') {
    if (isNotification) return null
    return {
      jsonrpc: '2.0',
      id: req.id ?? null,
      result: {
        tools: CORE_TOOL_SPECS.map((spec) => ({
          name: spec.name,
          description: spec.description,
          inputSchema: spec.inputSchema,
        })),
      },
    }
  }

  if (req.method === 'tools/call') {
    if (isNotification) return null
    const params = req.params ?? {}
    const toolName = typeof params.name === 'string' ? params.name : ''
    const toolArgs =
      params.arguments && typeof params.arguments === 'object' && !Array.isArray(params.arguments)
        ? (params.arguments as Record<string, unknown>)
        : {}

    const spec = CORE_TOOL_SPECS.find((t) => t.name === toolName)
    if (!spec) {
      return {
        jsonrpc: '2.0',
        id: req.id ?? null,
        error: { code: -32602, message: `Unknown tool: ${toolName}` },
      }
    }

    try {
      const value = stripUndefinedDeep(await spec.execute(workspaceRoot, toolArgs))
      return {
        jsonrpc: '2.0',
        id: req.id ?? null,
        result: {
          content: [{ type: 'text', text: JSON.stringify(value, null, 2) }],
          structuredContent: value,
        },
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      return {
        jsonrpc: '2.0',
        id: req.id ?? null,
        result: {
          isError: true,
          content: [{ type: 'text', text: message }],
        },
      }
    }
  }

  if (isNotification) return null
  return {
    jsonrpc: '2.0',
    id: req.id ?? null,
    error: { code: -32601, message: `Method not found: ${req.method}` },
  }
}

export function startMcpServer(workspaceRoot: string): void {
  const rl = createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  })

  rl.on('line', async (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    let parsed: JsonRpcRequest
    try {
      parsed = JSON.parse(trimmed) as JsonRpcRequest
    } catch {
      const errResp: JsonRpcResponse = {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      }
      process.stdout.write(`${JSON.stringify(errResp)}\n`)
      return
    }
    const response = await handleMcpRequest(parsed, workspaceRoot)
    if (response !== null) {
      process.stdout.write(`${JSON.stringify(response)}\n`)
    }
  })

  rl.on('close', () => {
    process.exit(0)
  })
}
