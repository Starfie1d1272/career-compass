import type { ReactNode } from 'react'

export type Disposer = () => void

export interface CordisLogger {
  info?(...args: unknown[]): void
  warn?(...args: unknown[]): void
  error?(...args: unknown[]): void
  debug?(...args: unknown[]): void
}

export interface AgentSessionMeta {
  readonly cwd?: string
  readonly parentSession?: string
  readonly agentPreset?: string
}

export interface AgentSessionLike {
  readonly id?: string
  readonly meta?: AgentSessionMeta
  readonly cwd?: string
}

export interface AgentLike {
  readonly session?: AgentSessionLike
  readonly cwd?: string
}

export interface ToolOutputContentBlock {
  readonly type: 'text'
  readonly text: string
}

export interface ToolRunContext {
  readonly callId?: string
  readonly agent?: AgentLike
  readonly host?: { readonly id?: string; readonly cwd?: string }
  readonly signal?: AbortSignal
}

export interface ToolDefinition<TArgs = Record<string, unknown>, TResult = unknown> {
  readonly name: string
  readonly description: string
  readonly parameters: Record<string, unknown>
  readonly output: {
    readonly schema: Record<string, unknown>
    readonly render: (args: TArgs, value: TResult) => ToolOutputContentBlock[]
  }
  readonly execute: (args: TArgs, exec: ToolRunContext) => Promise<TResult>
}

export interface CommandResult {
  readonly kind: 'success' | 'error'
  readonly text?: string
}

export interface CommandInvocation {
  readonly agent?: AgentLike
  readonly rawInput: string
  readonly attachments?: readonly unknown[]
  readonly signal?: AbortSignal
}

export interface CommandRegistration {
  readonly name: string
  readonly description: string
  readonly input?: {
    readonly hint: string
    readonly attachments?: boolean
  }
  readonly handler: (invocation: CommandInvocation) => CommandResult | Promise<CommandResult>
}

export interface SkillCandidate {
  readonly name: string
  readonly description: string
  readonly invocation: {
    readonly modelInvocable: boolean
    readonly userInvocable: boolean
  }
  readonly provider: string
  readonly source: string
  readonly rank: number
  readonly resourceBase?: {
    readonly kind: 'directory'
    readonly path: string
  }
  readonly locator: string
}

export interface SkillDefinition {
  readonly name: string
  readonly description: string
  readonly invocation: {
    readonly modelInvocable: boolean
    readonly userInvocable: boolean
  }
  readonly provider: string
  readonly source: string
  readonly resourceBase?: {
    readonly kind: 'directory'
    readonly path: string
  }
  readonly content: string
}

export interface SkillProviderControl {
  readonly invalidate: () => void
}

export interface SkillProvider {
  readonly name: string
  readonly list: (options: { readonly signal?: AbortSignal }) => Promise<{
    readonly candidates: SkillCandidate[]
    readonly complete: boolean
  }>
  readonly get: (candidate: SkillCandidate, options: { readonly signal?: AbortSignal }) => Promise<SkillDefinition | undefined>
}

export interface HostContext {
  readonly logger?: CordisLogger
  readonly tools: {
    readonly register: (definition: ToolDefinition<any, any>) => Disposer
  }
  readonly commands: {
    readonly register: (registration: CommandRegistration) => Disposer
  }
  readonly skills: {
    readonly registerProvider: (create: (control: SkillProviderControl) => SkillProvider) => Disposer
  }
  readonly effect?: (cb: () => void | Disposer, label?: string) => void
}

// ── Client Contract Types (aligned with deepseek-harness real types) ────────

export type SessionId = string

export type RemoteResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: { readonly code: string; readonly message: string } }

export interface RemoteCommands {
  readonly execute: (
    sessionId: SessionId,
    line: string,
    attachments: readonly unknown[],
  ) => Promise<RemoteResult<{ readonly commandId?: string; readonly result: CommandResult } | undefined>>
}

/** Aligned with `packages/api/session-controller/src/types.ts` SessionPromptRequest. */
export interface SessionPromptRequest {
  readonly requestId: string
  readonly sessionId: SessionId
  readonly mode: 'queue' | 'steer'
  readonly content: readonly { readonly type: 'text'; readonly text: string }[]
  readonly clientTimeZone?: string
}

export interface RemoteSession {
  readonly prompt: (request: SessionPromptRequest) => Promise<RemoteResult<{ readonly accepted: true } | unknown>>
}

/** Aligned with `packages/api/workspace-files/src/types.ts`. */
export interface WorkspaceFileStat {
  readonly absolutePath: string
  readonly version: string
  readonly bytes?: number
}

export interface WorkspaceFileText extends WorkspaceFileStat {
  readonly offset: number
  readonly text: string
  readonly lines: number
  readonly eof: boolean
}

export interface WorkspaceFileBytes extends WorkspaceFileStat {
  readonly offset: number
  readonly data: Uint8Array
  readonly eof: boolean
}

export interface WorkspaceDirectoryEntry {
  readonly name: string
  readonly type: 'file' | 'directory' | 'other'
  readonly size?: number
}

export interface WorkspaceDirectoryListing {
  readonly path: string
  readonly entries: readonly WorkspaceDirectoryEntry[]
  readonly truncated: boolean
}

export interface RemoteWorkspaceFiles {
  readonly read: (
    sessionId: SessionId,
    path: string,
    opts?: { readonly offset?: number; readonly limit?: number },
    signal?: AbortSignal,
  ) => Promise<RemoteResult<WorkspaceFileText>>
  readonly readBytes?: (
    sessionId: SessionId,
    path: string,
    opts?: { readonly range?: { readonly offset?: number; readonly length?: number }; readonly baseFile?: string },
    signal?: AbortSignal,
  ) => Promise<RemoteResult<WorkspaceFileBytes>>
  readonly list?: (
    sessionId: SessionId,
    path: string,
    signal?: AbortSignal,
  ) => Promise<RemoteResult<WorkspaceDirectoryListing>>
}

/** Aligned with `packages/client/resources/src/client/contract.ts`. */
export interface ResourceSnapshot<T = WorkspaceFileStat> {
  readonly status?: 'none' | 'loading' | 'live' | 'failed'
  readonly value?: T
  readonly failure?: unknown
}

export interface ObservableSnapshot<T> {
  readonly getSnapshot: () => T
  readonly subscribe: (listener: () => void) => Disposer
}

export interface ResourcesService {
  readonly source?: (address: string) => ObservableSnapshot<ResourceSnapshot>
  readonly pin?: (address: string, signal: AbortSignal) => void
}

/** Aligned with `packages/client/ui-sidebar-right/src/client/tab-registry.ts`. */
export interface SidebarRightGuideEntry {
  readonly id: string
  readonly order: number
  readonly title: () => string
  readonly description?: () => string
}

export interface SidebarRightTabDefinition {
  readonly id: string
  readonly kind: string
  readonly priority?: 'builtin' | 'extension' | 'fallback'
  readonly patterns?: readonly string[]
  readonly canOpen?: (address: string) => boolean
  readonly title: (address: string) => string
  readonly guide?: readonly SidebarRightGuideEntry[]
}

export interface DocumentPreviewDefinition {
  readonly id: string
  readonly extensions: readonly string[]
  readonly priority?: 'builtin' | 'extension'
  readonly title: () => string
  readonly loading: 'text-pages' | 'bytes-complete' | 'renderer'
  readonly wrap?: boolean
}

export interface DocumentTextPage {
  readonly offset: number
  readonly text: string
  readonly lines: number
}

export type DocumentContent =
  | { readonly kind: 'text'; readonly text: string; readonly pages: readonly DocumentTextPage[]; readonly eof: boolean }
  | { readonly kind: 'bytes'; readonly data: Uint8Array }
  | {
    readonly kind: 'renderer'
    readonly revision: number
    readonly loaded: (version: string) => void
    readonly failed: () => void
    readonly reload: () => void
  }

export interface DocumentPreviewProps {
  readonly sessionId?: SessionId
  readonly resourceAddress: string
  readonly content: DocumentContent
  readonly wrap?: boolean
  readonly addResource: (address: string) => void
  readonly setResources: (addresses: readonly string[]) => void
  readonly useResource: <K extends string = string>(address: string) => ResourceSnapshot<WorkspaceFileStat>
}

export type WorkspaceId = string

/** Aligned with `packages/api/workspace-controller/src/types.ts`. */
export interface WorkspaceView {
  readonly workspaceId: WorkspaceId
  readonly path: string
  readonly title: string
  readonly sessionIds: readonly SessionId[]
  readonly createdAt: string
  readonly updatedAt: string
}

export interface WorkspaceSnapshot {
  readonly items: readonly WorkspaceView[]
  readonly archivedSessionIds: readonly SessionId[]
  readonly pinnedSessionIds: readonly SessionId[]
  readonly state: 'idle' | 'loading' | 'error'
  readonly phase: 'pending' | 'ready'
  readonly error: unknown
}

export interface WorkspacesService {
  readonly list: ObservableSnapshot<WorkspaceSnapshot>
}

export interface UiWorkspaceService {
  readonly connectWorkspace: (
    workspaceId: WorkspaceId,
    options?: { readonly agentPreset?: string },
  ) => Promise<SessionId>
  readonly openSession?: (sessionId: SessionId) => void
  readonly startSession?: (workspaceId?: WorkspaceId) => void
}

export interface LayoutService {
  readonly selectPanel?: (panelId: string) => void
}

export interface SlotRegistrationMeta {
  readonly name: string
  readonly key?: string
  readonly id?: string
  readonly order?: number
  readonly label?: () => string
  readonly locale?: string
  readonly inject?: (...args: any[]) => Record<string, unknown>
}

export interface ClientContext {
  readonly slots: {
    readonly inject: (name: string, register: () => Disposer) => Disposer
    readonly register: (
      meta: SlotRegistrationMeta,
      component: (props: any) => ReactNode,
    ) => Disposer
  }
  readonly remote: {
    readonly commands: RemoteCommands
    readonly session?: RemoteSession
    readonly workspaceFiles: RemoteWorkspaceFiles
  }
  readonly sidebarRight: {
    readonly openResource: (address: string, options?: Record<string, unknown>) => void
    readonly openTab?: (kind: string, options?: Record<string, unknown>) => void
  }
  readonly sidebarRightTabs: {
    readonly register: (definition: SidebarRightTabDefinition) => Disposer
  }
  readonly documentPreviews?: {
    readonly register: (definition: DocumentPreviewDefinition) => Disposer
  }
  readonly resources?: ResourcesService
  readonly workspaces?: WorkspacesService
  readonly uiWorkspace?: UiWorkspaceService
  readonly layout?: LayoutService
  readonly get?: <T = unknown>(service: string) => T | undefined
  readonly effect: (cb: () => void | Disposer, label?: string) => void
}
